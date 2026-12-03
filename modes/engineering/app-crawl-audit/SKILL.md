---
name: app-crawl-audit
description: Crawl every route of a running web app with Playwright and report what's broken — pages that 404/500, JavaScript errors, failed API calls, broken internal links, slow pages and basic accessibility gaps — with screenshots at phone and desktop sizes. Use it whenever the user asks to "crawl the app/portal", "check every page", "find broken pages", "smoke-test the frontend", "audit the site", before a demo or release, after a big frontend merge, or when a portal shows errors and he wants the full picture rather than one page.
---

# app-crawl-audit

One person clicking around finds the page they happened to open. A crawl finds the page nobody opened since the API under it changed. The bundled script does the mechanical part; your job is setup, judgment and the write-up.

## 1. Set up

- **Target:** a local dev server or a non-production deployment. Never crawl production or a third party's site unless the user explicitly says so. Ask if unsure.
- **Auth:** for logged-in areas, sign in once with a documented **test** account and save a Playwright storage state:
  `npx playwright codegen --save-storage=auth.json <login-url>` (the user logs in), or script the login with credentials from env vars. Keep `auth.json` out of git; it holds session cookies.
- **Seeds:** the script reads `/sitemap.xml` and follows same-origin links. Apps with routes not linked from the UI (Next.js `app/` folders, React Router configs, admin pages) need seeds: list them from the router files and pass them **without the leading slash**, e.g. `--seeds about,admin/reports` (the root page is always crawled, so leave `/` out). On Windows Git Bash, an argument starting with `/` gets rewritten into a Windows path (`/` → `C:/Program Files/Git/`). The script refuses such seeds rather than silently dropping them; prefix the command with `MSYS_NO_PATHCONV=1` if you need leading slashes.
- **Playwright:** the script finds it in the project, globally, or inside another global tool. If it isn't anywhere, install it in a scratch folder (`npm i playwright && npx playwright install chromium`) and run the script from there.

## 2. Run

```bash
node <skill-dir>/scripts/crawl.mjs --base http://localhost:3000 --out crawl-report \
  [--seeds dashboard,settings] [--storage-state auth.json] [--max-pages 60] [--depth 4]
```

It also flags images that return 200 but can't be rendered (a wrong file or an HTML error page behind an image URL). It navigates by GET only. It never clicks or submits, and it skips URLs that look destructive (logout, delete, remove, unsubscribe; change with `--skip`). It runs one page at a time to stay light on RAM. Output: `crawl-report/report.md`, `findings.json`, and `screenshots/<route>-390w.png` / `-1440w.png`.

## 3. Read and judge (the part the script can't do)

- **Look at the screenshots** of every page with issues, plus a sample of clean ones at 390w: layout overflow, cut-off tables, overlapping elements and empty states that should have data. The script measures errors, not ugliness.
- **Group failed requests by endpoint.** Ten pages failing on one `GET /v1/x → 404` is one bug (often a frontend calling a route the backend never registered). Name the endpoint and the pages that use it.
- **Separate signal from noise:** third-party script errors, favicon 404s and dev-only warnings (React key warnings, HMR) go in a "noise" list, not the findings.
- For anything that looks like a backend contract gap, check the backend's routes before blaming the frontend.

## 4. Report

Reply with a short summary and save `crawl-report/AUDIT.md`:

```markdown
# App crawl audit: <app> (<env>, <absolute date>)
**Pages:** n crawled, m not reached · **Verdict:** <one line>
## Blocking (broken pages, JS crashes, core API failures)
| # | Route(s) | Problem | Evidence (status / error / screenshot) | Likely cause |
## Should fix (layout at 390w, a11y, slow pages)
## Noise (ignored, with reason)
## Not covered (routes needing other roles, data or seeds)
```

Offer next steps: fix the top items, re-run the crawl after the fix with the same seeds, or run live-verify on a backend gap.
