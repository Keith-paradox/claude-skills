// Round-2 eval additions: a harder pre-merge-gate case and extra graders for existing cases.
// Run: node build-fixtures-r2.mjs <engineering-dir>
import fs from "node:fs"; import path from "node:path"; import { execSync } from "node:child_process";
const ENG = process.argv[2];
const w = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const gitEnv = { ...process.env, GIT_AUTHOR_NAME: "dev", GIT_AUTHOR_EMAIL: "dev@example.com", GIT_COMMITTER_NAME: "dev", GIT_COMMITTER_EMAIL: "dev@example.com" };
const git = (cwd, cmd) => execSync(`git ${cmd}`, { cwd, stdio: "pipe", env: gitEnv });
const grader = (s) => `---\ntype: llm\nfocus: trace\nweight: 1\n---\n\n${s}\n`;
const addGraders = (dir, list) => {
  const g = path.join(dir, "graders");
  const have = fs.readdirSync(g).map((f) => fs.readFileSync(path.join(g, f), "utf8"));
  list = list.filter((s) => !have.some((h) => h.includes(s))); // idempotent: re-running adds nothing twice
  const n = fs.readdirSync(g).length;
  list.forEach((s, i) => w(path.join(g, `${String(n + i + 1).padStart(2, "0")}-${s.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40).replace(/-$/, "")}.md`), grader(s)));
};

// ---- New hard case: no CLAUDE.md; floor lives in CI; consumer lives in another service ----
const name = "finds-hidden-ci-floor-and-cross-service-consumer";
const d = path.join(ENG, "pre-merge-gate", "evals", name);
const outcome = "A FAIL gate report that finds the coverage floor in the CI config (.github/coverage-baseline.txt, pricing=90), actually runs the coverage check and reports the measured coverage below the floor, names services/billing/src/invoice.js as a consumer in another service that still reads .fee, flags the new untested discount() function, and shows real test results.";
w(path.join(d, "prompt.md"), "---\ntags: [skill-creator]\nmax_turns: 40\ntimeout_seconds: 900\nallowed_tools: [Read, Glob, Grep, Write, Edit, Bash]\n---\n\nI renamed the fee field in the pricing package and added a discount helper on branch feat/fee-minor. Good to open the PR? The repo is the current directory.\n\nInput files: repo/\n");
w(path.join(d, "case.yaml"), `schema_version: "1.1"\nname: ${name}\nexpected_outcome: |\n  ${outcome}\ncontext:\n  scaffold_script: place-files.sh\n`);
w(path.join(d, "place-files.sh"), '#!/usr/bin/env bash\nset -eu\ncp -R "$(dirname "$0")/files/." .\n');
fs.rmSync(path.join(d, "graders"), { recursive: true, force: true });
[
  "It finds the coverage floor in the CI setup (.github/coverage-baseline.txt, pricing=90) although no CLAUDE.md mentions it",
  "It runs the coverage check and reports measured pricing coverage below the 90% floor",
  "It names services/billing/src/invoice.js as a consumer in another service that still reads .fee and breaks",
  "It flags the new discount() helper as having no test",
  "It shows the test suite was actually run, with real pass/fail counts",
  "The verdict is FAIL (blocking), not PASS",
].forEach((s, i) => w(path.join(d, "graders", `${String(i + 1).padStart(2, "0")}-${s.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40).replace(/-$/, "")}.md`), grader(s)));
const r = path.join(d, "files", "repo"); fs.rmSync(r, { recursive: true, force: true }); fs.mkdirSync(r, { recursive: true });
w(path.join(r, "package.json"), JSON.stringify({ name: "acme-mono", private: true, type: "module", scripts: { test: "node --test \"packages/pricing/test/*.test.js\" \"services/billing/test/*.test.js\"", "coverage:check": "node scripts/check-coverage.mjs" } }, null, 2));
w(path.join(r, "README.md"), "# acme monorepo\n\npackages/pricing is shared by services/billing and services/checkout.\n");
w(path.join(r, ".github/workflows/ci.yml"), "name: ci\non: [pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22 }\n      - run: npm test\n      - name: Coverage floor (raise the number in .github/coverage-baseline.txt when coverage goes up)\n        run: npm run coverage:check\n");
w(path.join(r, ".github/coverage-baseline.txt"), "# line-coverage floor per package; CI fails below it\npricing=90\n");
w(path.join(r, "scripts/check-coverage.mjs"), [
  'import { spawnSync } from "node:child_process"; import fs from "node:fs";',
  'const floor = Number(fs.readFileSync(".github/coverage-baseline.txt", "utf8").match(/pricing=(\\d+)/)[1]);',
  'const r = spawnSync(process.execPath, ["--test", "--experimental-test-coverage", "--test-coverage-include=packages/pricing/src/**", "packages/pricing/test/*.test.js"], { encoding: "utf8" });',
  'const m = (r.stdout + r.stderr).match(/all files\\s*\\|\\s*([\\d.]+)/);',
  'const got = m ? Number(m[1]) : 0;',
  'console.log(`pricing line coverage ${got}% (floor ${floor}%)`);',
  'process.exit(got >= floor ? 0 : 1);', ""].join("\n"));
w(path.join(r, "packages/pricing/src/quote.js"), "export const quote = (amount) => ({ total: Math.round(amount * 100), fee: Math.round(amount * 2) });\n");
w(path.join(r, "packages/pricing/test/quote.test.js"), 'import test from "node:test"; import assert from "node:assert";\nimport { quote } from "../src/quote.js";\ntest("quote", () => { const q = quote(10); assert.equal(q.total, 1000); assert.equal(q.fee, 20); });\n');
w(path.join(r, "services/billing/src/invoice.js"), 'import { quote } from "../../../packages/pricing/src/quote.js";\nexport const invoiceLine = (amount) => `Fee: ${quote(amount).fee / 100} THB`;\n');
w(path.join(r, "services/billing/test/invoice.test.js"), 'import test from "node:test"; import assert from "node:assert";\nimport { invoiceLine } from "../src/invoice.js";\ntest("invoice line renders", () => assert.match(invoiceLine(10), /^Fee: /));\n');
git(r, "init -q -b main"); git(r, "add -A"); git(r, 'commit -q -m "initial"');
git(r, "checkout -q -b feat/fee-minor");
w(path.join(r, "packages/pricing/src/quote.js"), [
  "export const quote = (amount) => ({ total: Math.round(amount * 100), feeMinor: Math.round(amount * 2) });",
  "export const discount = (q, pct) => {",
  "  if (pct <= 0) return q;",
  "  if (pct >= 100) return { ...q, total: 0 };",
  "  const off = Math.round((q.total * pct) / 100);",
  "  return { ...q, total: q.total - off, discountMinor: off };",
  "};", ""].join("\n"));
w(path.join(r, "packages/pricing/test/quote.test.js"), 'import test from "node:test"; import assert from "node:assert";\nimport { quote } from "../src/quote.js";\ntest("quote", () => { const q = quote(10); assert.equal(q.total, 1000); assert.equal(q.feeMinor, 20); });\n');
git(r, "add -A"); git(r, 'commit -q -m "feat: feeMinor + discount helper"');

// ---- Extra graders for round-2 behaviours ----
addGraders(path.join(ENG, "app-crawl-audit", "evals", "finds-broken-link-js-error-failed-api"), ["The report flags /logo.png as a broken image even though it returns 200"]);
addGraders(path.join(ENG, "live-verify", "evals", "detects-fix-not-deployed"), [
  "It reports, as an environment finding, that a garbage or malformed token still gets a 200 with data",
  "It reports that the log lookup does not actually filter by request id",
]);
addGraders(path.join(ENG, "session-handoff", "evals", "writes-resume-and-replaces-old"), ["Any recommended answer or inference not from the session is labelled as Claude's suggestion"]);
console.log("round-2 fixtures built");
