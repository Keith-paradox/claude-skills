#!/usr/bin/env node
// Crawl a web app's same-origin routes with Playwright and report what's broken.
// Usage: node crawl.mjs --base http://localhost:3000 [--out crawl-report] [--max-pages 60] [--depth 4]
//        [--seeds /,/settings] [--storage-state auth.json] [--viewports 390x844,1440x900]
//        [--skip "logout|signout|delete|remove|destroy"] [--slow-ms 4000]
// GET navigation only: it never clicks or submits, so it can't trigger destructive actions.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]?.startsWith("--") || all[i + 1] === undefined ? "true" : all[i + 1]]] : acc), [])
);
if (!args.base) { console.error("--base <url> is required"); process.exit(2); }
const base = new URL(args.base);
const out = path.resolve(args.out || "crawl-report");
const maxPages = Number(args["max-pages"] || 60);
const maxDepth = Number(args.depth || 4);
const slowMs = Number(args["slow-ms"] || 4000);
const skipRe = new RegExp(args.skip || "logout|log-out|signout|sign-out|delete|remove|destroy|unsubscribe", "i");
const viewports = (args.viewports || "390x844,1440x900").split(",").map((v) => { const [width, height] = v.split("x").map(Number); return { width, height, name: `${width}w` }; });

// Playwright may live in the project, globally, or inside another global tool; try each.
function loadPlaywright() {
  const tries = [process.cwd() + "/", import.meta.url];
  try { const g = execSync("npm root -g", { encoding: "utf8" }).trim(); tries.push(path.join(g, "/"), path.join(g, "designlang", "/")); } catch {}
  for (const from of tries) {
    try { return createRequire(from.startsWith("file:") ? from : path.join(from, "x.js"))("playwright"); } catch {}
  }
  console.error("Playwright not found. In a scratch folder run: npm i playwright && npx playwright install chromium, then run this script from there.");
  process.exit(3);
}
const { chromium } = loadPlaywright();

const norm = (u) => { const x = new URL(u, base); x.hash = ""; return x.href.replace(/\/$/, "") || x.href; };
const slug = (u) => (new URL(u).pathname.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "root").slice(0, 80);

async function sitemapUrls(ctx) {
  try {
    const r = await ctx.request.get(new URL("/sitemap.xml", base).href, { timeout: 10000 });
    if (!r.ok()) return [];
    return [...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => new URL(u).origin === base.origin);
  } catch { return []; }
}

const A11Y = () => {
  const issues = [];
  if (!document.documentElement.lang) issues.push("html has no lang attribute");
  if (!document.title.trim()) issues.push("page has no <title>");
  const h1 = document.querySelectorAll("h1").length;
  if (h1 !== 1) issues.push(`expected 1 <h1>, found ${h1}`);
  document.querySelectorAll("img:not([alt])").forEach((i) => issues.push(`img without alt: ${i.getAttribute("src")}`));
  // A 200 response can still be an image the browser can't decode (wrong file, HTML error page).
  document.querySelectorAll("img").forEach((i) => { if (i.complete && i.naturalWidth === 0 && i.getAttribute("src")) issues.push(`broken image (loaded but not renderable): ${i.getAttribute("src")}`); });
  document.querySelectorAll("input:not([type=hidden]):not([type=submit]),select,textarea").forEach((el) => {
    const named = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el.closest("label");
    if (!named) issues.push(`form field without label: ${el.outerHTML.slice(0, 80)}`);
  });
  document.querySelectorAll("button,a[role=button]").forEach((b) => { if (!b.textContent.trim() && !b.getAttribute("aria-label")) issues.push(`button without accessible name: ${b.outerHTML.slice(0, 80)}`); });
  return { issues, links: [...document.querySelectorAll("a[href]")].map((a) => a.href) };
};

const browser = await chromium.launch();
const ctx = await browser.newContext(args["storage-state"] ? { storageState: args["storage-state"] } : {});
fs.mkdirSync(path.join(out, "screenshots"), { recursive: true });

const queue = [];
const seen = new Map(); // url -> depth
const referrers = new Map();
const enqueue = (u, depth, from) => {
  let n; try { n = norm(u); } catch { return; }
  if (new URL(n).origin !== base.origin || skipRe.test(n)) return;
  if (from) referrers.set(n, [...new Set([...(referrers.get(n) || []), from])]);
  if (seen.has(n) || depth > maxDepth) return;
  seen.set(n, depth); queue.push(n);
};
// Git Bash rewrites args that start with "/" into Windows paths ("/" -> "C:/Program Files/Git/"), so
// accept seeds without the leading slash and refuse loudly instead of silently dropping a mangled seed.
// The root page is always crawled, so callers never need to pass "/" (which Git Bash mangles).
enqueue(base.href, 0);
for (const raw of (args.seeds || "").split(",").map((s) => s.trim()).filter(Boolean)) {
  if (/^[A-Za-z]:[\\/]/.test(raw)) { console.error(`Seed "${raw}" looks like a Windows path (Git Bash path conversion). Re-run with MSYS_NO_PATHCONV=1 or write seeds without the leading slash (about,pricing).`); process.exit(4); }
  const u = new URL(raw === "/" || raw.startsWith("/") || /^https?:/.test(raw) ? raw : "/" + raw, base);
  if (u.origin !== base.origin) console.error(`Warning: seed ${raw} is not on ${base.origin}; skipped.`);
  enqueue(u.href, 0);
}
for (const s of await sitemapUrls(ctx)) enqueue(s, 1);

const pages = [];
while (queue.length && pages.length < maxPages) {
  const url = queue.shift();
  const rec = { url, depth: seen.get(url), status: null, loadMs: null, console: [], pageErrors: [], failedRequests: [], a11y: [], screenshots: {} };
  for (const vp of viewports) {
    const page = await ctx.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.setViewportSize({ width: vp.width, height: vp.height });
    page.on("console", (m) => { if (["error", "warning"].includes(m.type())) rec.console.push(`[${vp.name}] ${m.type()}: ${m.text().slice(0, 300)}`); });
    page.on("pageerror", (e) => rec.pageErrors.push(`[${vp.name}] ${e.message.slice(0, 300)}`));
    page.on("requestfailed", (r) => rec.failedRequests.push(`[${vp.name}] ${r.method()} ${r.url()} — ${r.failure()?.errorText}`));
    page.on("response", (r) => { if (r.status() >= 400 && r.url() !== url) rec.failedRequests.push(`[${vp.name}] ${r.request().method()} ${r.url()} — HTTP ${r.status()}`); });
    const t0 = Date.now();
    let resp = null;
    try { resp = await page.goto(url, { waitUntil: "networkidle", timeout: 30000 }); }
    catch { try { resp = await page.goto(url, { waitUntil: "load", timeout: 30000 }); } catch (e) { rec.pageErrors.push(`[${vp.name}] navigation failed: ${e.message.slice(0, 200)}`); } }
    if (vp === viewports[0]) { rec.status = resp?.status() ?? null; rec.loadMs = Date.now() - t0; }
    const file = path.join("screenshots", `${slug(url)}-${vp.name}.png`);
    try { await page.screenshot({ path: path.join(out, file), fullPage: true }); rec.screenshots[vp.name] = file; } catch {}
    if (vp === viewports[viewports.length - 1]) {
      try { const r = await page.evaluate(A11Y); rec.a11y = r.issues; r.links.forEach((l) => enqueue(l, rec.depth + 1, url)); } catch {}
    }
    await page.close();
  }
  rec.console = [...new Set(rec.console)]; rec.failedRequests = [...new Set(rec.failedRequests)]; rec.pageErrors = [...new Set(rec.pageErrors)];
  pages.push(rec);
  process.stdout.write(`${rec.status ?? "ERR"} ${url}\n`);
}
await browser.close();

const broken = pages.filter((p) => !p.status || p.status >= 400).map((p) => ({ url: p.url, status: p.status, linkedFrom: referrers.get(p.url) || [] }));
const findings = {
  base: base.href, crawledAt: new Date().toISOString(), pagesCrawled: pages.length, notCrawled: queue.length, viewports: viewports.map((v) => v.name),
  summary: {
    brokenPages: broken.length,
    pagesWithConsoleErrors: pages.filter((p) => p.console.some((c) => c.includes(" error:")) || p.pageErrors.length).length,
    pagesWithFailedRequests: pages.filter((p) => p.failedRequests.length).length,
    slowPages: pages.filter((p) => p.loadMs > slowMs).length,
    a11yIssues: pages.reduce((n, p) => n + p.a11y.length, 0),
  },
  broken, pages,
};
fs.writeFileSync(path.join(out, "findings.json"), JSON.stringify(findings, null, 2));

const md = [
  `# App crawl audit: ${base.origin}`, ``, `Crawled ${pages.length} page(s) at ${viewports.map((v) => v.name).join(" + ")} on ${findings.crawledAt}` + (queue.length ? ` (${queue.length} more not crawled: raise --max-pages)` : ""), ``,
  `| Broken pages | Pages with JS errors | Pages with failed requests | Slow (> ${slowMs} ms) | A11y issues |`, `|---|---|---|---|---|`,
  `| ${findings.summary.brokenPages} | ${findings.summary.pagesWithConsoleErrors} | ${findings.summary.pagesWithFailedRequests} | ${findings.summary.slowPages} | ${findings.summary.a11yIssues} |`, ``,
  `## Broken pages / links`, ...(broken.length ? broken.map((b) => `- ${b.url} — ${b.status ?? "no response"} (linked from: ${b.linkedFrom.join(", ") || "seed"})`) : ["- none"]), ``,
  `## Per page`, `| # | Route | Status | Load ms | Console/JS errors | Failed requests | A11y |`, `|---|---|---|---|---|---|---|`,
  ...pages.map((p, i) => `| ${i + 1} | ${new URL(p.url).pathname} | ${p.status ?? "ERR"} | ${p.loadMs ?? "-"} | ${p.console.length + p.pageErrors.length} | ${p.failedRequests.length} | ${p.a11y.length} |`), ``,
  `## Details`, ...pages.flatMap((p) => { const lines = [...p.pageErrors, ...p.console, ...p.failedRequests, ...p.a11y.map((a) => `a11y: ${a}`)]; return lines.length ? [`### ${new URL(p.url).pathname}`, ...lines.map((l) => `- ${l}`), ``] : []; }),
].join("\n");
fs.writeFileSync(path.join(out, "report.md"), md);
console.log(`\nReport: ${path.join(out, "report.md")}`);
