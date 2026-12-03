---
name: live-verify
description: Verify that a fix or feature actually works on a live deployed environment (dev, staging, QA) rather than locally — confirm the new build is deployed, reproduce the original bug and show it no longer happens, check a neighbouring flow for regressions, pull logs by correlation id, and record a VERIFIED / NOT VERIFIED verdict with redacted evidence. Use it whenever the user says "test it live", "verify on dev", "check it works on staging", "is it fixed on AWS", after a merge that deployed, or before telling anyone a deployed bug is fixed.
---

# live-verify

Unit tests prove the code; only the deployed environment proves the fix. The most common false "it's fixed" comes from testing before the new build is actually running, so that is checked first.

## 0. Safety rails (read before any request)

- **Never production** unless the user names that environment explicitly in this conversation. A URL containing `prod`, `api.` with no env marker, or a payments/banking partner's live host counts as production until proven otherwise.
- Respect the project's availability window and working-hours rules (read the project CLAUDE.md and memory). Get the local time reliably: in Git Bash `TZ` may be ignored, so compute from `date -u` or PowerShell's `ConvertTimeBySystemTimeZoneId`.
- Infrastructure access is **read-only**: logs, `kubectl get/describe/logs`, read-only DB queries, dashboards. No apply, patch, delete, restart, rotate or scale unless the user asks for that exact action.
- Credentials come from env vars, secret stores or the project's documented test accounts. Never print a secret, token or full PII in the output or the results doc. Mask them (`eyJ…last4`, `a***@example.com`).
- Prefer test personas and test orgs the project documents. Don't create real money movement, real emails or real partner calls unless the test is explicitly about that and the user agreed.

## 1. Is the change deployed?

Find the merge commit/PR, then prove the environment runs it: a version/health endpoint, the image tag or pod age (`kubectl get pods -o wide`), the CI/CD deploy run (`gh run list/watch`), or a log line only the new code emits. If it isn't deployed (or you can't tell), don't verify the fix: the old build's result proves nothing about it, and a lucky 200 becomes a false pass.

**Still use the trip.** While you wait for the deploy, run the environment sanity checks below. They test the environment rather than the fix, so the build doesn't matter, and they often catch problems nobody was looking for. Report their results as **environment findings**, separate from the fix verdict:
- Authz edges: the protected endpoint with **no** token, a **malformed/garbage** token, and (if documented) another role's token must all be refused (401/403). A garbage token that gets data is a security finding: raise it loudly.
- Correlation: send your own request id and confirm the response echoes it and the log lookup actually filters by it. If logs return the same lines for any id, log evidence can't be trusted later; say so.
- Health of the dependencies the fix needs (version endpoint, health endpoint).
Then give the BLOCKED verdict, the check plan to run after the deploy, and offer to schedule the re-check.

## 2. Gather environment facts

From project CLAUDE.md, memory, `docs/` test-account pages, `.env.example`, runbooks: base URLs per gateway/service, personas and how to log in (OTP/MFA notes), log locations (CloudWatch log groups, k8s namespaces), correlation-id header names. List what you're using in one short table (no secrets).

## 3. Write the check plan before running it

| # | Claim | Request / action | Expected proof |
|---|---|---|---|

Always include:
1. **The original repro.** The exact request or steps that showed the bug must now behave correctly.
2. **The fix's positive path.** The new or changed behaviour works.
3. **One neighbour.** The nearest flow the change could break (a sibling endpoint, the other role, the other direction of the contract).
4. **Authz edge** when the change touches permissions: the wrong role still gets refused.

## 4. Run it and collect evidence

For each step capture method, URL (no secrets in query strings), status, the relevant part of the body, timing, and the correlation/request id. Then pull the server-side logs for that id (CloudWatch Logs Insights, `kubectl logs --since`, provider console). A 200 with an error in the logs is not a pass.

## 5. Verdict

- **VERIFIED**: every planned check passed with evidence on the deployed build.
- **NOT VERIFIED**: at least one check failed. Give the failing evidence and a root-cause hypothesis, then switch to systematic debugging (don't patch blindly).
- **BLOCKED**: environment down, outside its window, missing access or not deployed. Say what unblocks it and offer to schedule a re-check.

## 6. Record it

Follow the project's existing test-doc convention if it has one (find the latest results file and mirror its structure; same day → update that file in place, current state only; new day → new dated file). Otherwise write `verification/YYYY-MM-DD-<topic>.md`:

```markdown
# Live verification: <topic>   (<env>, <absolute date + timezone>)
**Verdict:** VERIFIED | NOT VERIFIED | BLOCKED
**Build:** <commit / image tag / deploy run>
| # | Check | Request | Expected | Actual | Result | Correlation id |
## Log evidence
## Notes / follow-ups
```
