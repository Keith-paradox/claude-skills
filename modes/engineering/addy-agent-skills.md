---
name: addy-agent-skills
domain: engineering
description: addyosmani/agent-skills — 25 senior-engineer lifecycle skills (define, plan, build, verify, review, ship), 9 commands, 4 agents, with trigger evals.
source: https://github.com/addyosmani/agent-skills
license: MIT
updated: 2026-11-17
---

# agent-skills (Addy Osmani)

About 118k stars, v0.6.16. Ships trigger evals, so each skill is tested to fire when it should and stay quiet when it shouldn't. **Plugin not installed.** Six skills plus the shared references are vendored at [addy/skills/](addy/skills/) (pinned commit in `addy/NOTICE.md`). Installing the whole pack would compete with Ponytail, mattpocock and Compound Engineering for the same triggers, so cherry-pick.

## Everything it does, and when to pick it

| Stage | Skills / commands | Pick from here when… |
|---|---|---|
| Define | `interview-me`, `idea-refine`, `spec-driven-development` (`/spec`), **`constraint-driven-development`** (`/constraints` → CONSTRAINTS.md quality bar; catches agents silencing checks) | **constraints**: a project needs an explicit quality bar that agents can't quietly lower |
| Plan | `planning-and-task-breakdown` (`/plan`) | — (Compound Engineering / Superpowers rank higher) |
| Build | `incremental-implementation`, `test-driven-development`, `context-engineering`, **`source-driven-development`** (cites official docs), **`doubt-driven-development`** (adversarial fresh-context review), `frontend-ui-engineering`, `api-and-interface-design` | **source-driven**: unfamiliar library or API, where you must not guess. **doubt-driven**: a high-stakes change needs a second, sceptical pass |
| Verify | `browser-testing-with-devtools` (Chrome DevTools MCP), `debugging-and-error-recovery` | DevTools-level performance/network debugging |
| Review | `code-review-and-quality` (`/agent-skills:review`), `code-simplification`, `security-and-hardening`, **`performance-optimization`** (`/webperf`) | **webperf**: Core Web Vitals / bundle audits |
| Ship | `git-workflow-and-versioning`, `ci-cd-and-automation`, **`deprecation-and-migration`**, `documentation-and-adrs`, **`observability-and-instrumentation`**, `shipping-and-launch` (`/ship`) | **migrations, observability, ADRs**: gaps nothing else in the library covers |

Agents: code-reviewer, test-engineer, security-auditor, web-performance-auditor.

## Install

- Plugin: `/plugin marketplace add addyosmani/agent-skills` → `/plugin install agent-skills@addy-agent-skills`. Use `/agent-skills:review`, because `/review` clashes with the built-in.
- Cherry-pick (recommended): `npx skills add addyosmani/agent-skills --skill <name>`. Single-skill installs leave out the shared `references/` checklists; copy them too if a skill cites them.
- Opt-in hooks: skip `simplify-ignore`. It rewrites files on disk and can leave them half-filtered after a crash.

