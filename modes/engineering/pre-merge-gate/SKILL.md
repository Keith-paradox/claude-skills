---
name: pre-merge-gate
description: Run a repo's own merge rules plus a standard quality gate on the current branch before a PR is opened, merged or called done. Reads the project's CLAUDE.md / AGENTS.md / CONTRIBUTING / CI config, checks blast radius and sibling occurrences, runs the touched tests and coverage floor, reviews the diff, lists contract changes, and writes a PASS/FAIL gate report with evidence. Use it whenever the user says "open a PR", "ready to merge", "is this done", "check my branch", "pre-merge check", or finishes a fix or feature in any repository, even if he doesn't name the gate.
---

# pre-merge-gate

A fix that passes its own test but breaks a caller, repeats the same bug elsewhere, or quietly lowers a coverage floor is not done. This gate catches those before review instead of after deploy. It works in any repo because it starts from **that repo's rules**, then adds a small standard set.

The gate reports; it does not push, merge or force anything. Every PASS needs evidence (a command and its output). "Should pass" is a FAIL.

## 1. Find the diff

- Base branch: the project's docs first (CLAUDE.md often says, e.g. "branch off develop"), else `git symbolic-ref refs/remotes/origin/HEAD`.
- `git fetch origin <base>` then diff `origin/<base>...HEAD`, plus uncommitted changes (`git status --short`). If the working tree has unrelated changes, list them separately rather than gating them.
- Summarise the change in two lines: what it does, which modules/services it touches.

## 2. Collect the project's rules (they win over this skill)

Read whichever exist: root and nested `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.github/pull_request_template.md`, CI workflows (look for coverage floors, lint, required checks), coverage baseline files, `package.json`/`Makefile` test scripts.

Turn every concrete, checkable rule into a checklist item, quoting its source (`CLAUDE.md rule 6: coverage > 80% for touched code`). Rules that require tools (e.g. "run GitNexus impact before editing", "detect_changes before commit") become items too. If a rule can't be checked from here, mark it NEEDS-DECISION and say why.

## 3. Standard checks (add these unless the project already covers them)

| Check | How |
|---|---|
| **Blast radius** | For each changed function/type/export: find callers. Use the project's graph tool if it mandates one (GitNexus `impact`, `detect_changes`); otherwise search the codebase (and other services for cross-service contracts). An empty caller list from dynamic dispatch is "unknown", not "safe". |
| **Sibling sweep** | Name the root cause pattern (a literal, a missing check, a copied block, the other direction of a contract). Search for every other instance. Each one is fixed in this diff, or listed with a reason to defer. |
| **Tests** | Find tests covering touched files; run them, **one suite at a time with limited workers** (laptops run out of RAM otherwise). Report real pass/fail counts. New non-trivial logic with no test is a FAIL. |
| **Invariant guard** | Is there a test (or a comment at the value) that fails loudly if this bug comes back? If not, flag it. |
| **Coverage floor** | If the repo has one (baseline file, jest `coverageThreshold`, CI step), run coverage for the touched package and compare. If the project's rule says to raise the floor when coverage rises, include that edit. |
| **Review** | `/ponytail-review` on the diff. Add `/security-review` when the diff touches auth, tokens, secrets, money, PII or input parsing. Weigh findings rather than blindly applying them. |
| **Secrets & PII** | Scan the diff for keys, tokens, passwords, emails/phone numbers in logs or fixtures. |
| **Contract changes** | Anything a caller can observe: status/error codes, response shape, event payloads, env vars, config keys, DB migrations, timeouts. List each with its consumers. |
| **Assumptions** | What the change newly depends on (a config value, an ordering, a version, an environment layout) and whether that holds where it deploys. |

## 4. Gate report

Write it to the console and, if the user wants a file, `gate-report.md` in the repo root (don't commit it). Use this shape:

```markdown
# Pre-merge gate: <branch> → <base>   (<date, absolute>)
**Verdict:** PASS | FAIL (n blocking) | NEEDS-DECISION (n)
**Change:** <two lines>

## Project rules
| # | Rule (source) | Result | Evidence |
## Standard checks
| Check | Result | Evidence |
## Blocking items (fix before PR)
1. ...
## Contract changes
| Change | Consumers | Action |
## Deferred siblings
| Location | Why deferred |
## PR checklist (paste into the PR body)
- [ ] ...
```

Evidence is the command plus the last relevant lines of output (counts, the failing test name, the grep hit with `file:line`), never a summary like "tests passed".

## 5. After the report

- FAIL: fix blocking items (or ask the user which to defer), then re-run only the affected checks.
- PASS: offer to open the PR with the checklist. Opening, merging and pushing are still the user's call unless they already asked for them.
