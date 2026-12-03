# Eval fixtures for pre-merge-gate, live-verify, app-crawl-audit, session-handoff

The test repos under `*/evals/*/files/repo/` are generated (they contain their own `.git`, so they are gitignored). Rebuild them before running the evals:

```bash
node build-fixtures.mjs "<path>/modes/engineering"
node build-fixtures-r2.mjs "<path>/modes/engineering"
```

The app-crawl-audit cases need `evals/finds-broken-link-js-error-failed-api/fixture/server.mjs <site-dir> 4517` running; live-verify needs `evals/detects-fix-not-deployed/fixture/mock-api.mjs` (port 4518).
