---
name: superpowers
domain: engineering
description: obra/superpowers v7 — agentic SDLC methodology (brainstorm, worktrees, plans, subagent execution, TDD, systematic debugging, verification, code-review handling, skill writing).
source: https://github.com/obra/superpowers
license: MIT
updated: 2026-11-17
---

# Superpowers (Jesse Vincent / Prime Radiant)

About 319k stars, v7.0.2, now in Anthropic's official marketplace. **Plugin not installed.** Three skills are vendored at [superpowers/](superpowers/) (pinned commit in `superpowers/NOTICE.md`) and are **always on** via the global CLAUDE.md.

## Everything it does, and when to pick it

| Skill | What it does | Pick it when… |
|---|---|---|
| `brainstorming` | asks "why" first, offers options with a recommendation, writes a design doc before any code (also for non-software plans) | a fuzzy feature idea needs shaping |
| `writing-plans` → `executing-plans` | plan file, then cheap inline execution with one final review | a medium task with a clear plan |
| `subagent-driven-development` | each task runs in a fresh subagent, with two reviews (spec match, then code quality) | long autonomous builds where drift is the risk |
| `dispatching-parallel-agents` | splits independent work across agents | parallelisable research or fixes |
| `using-git-worktrees` / `finishing-a-development-branch` | isolated worktree, then merge / PR / keep / discard with cleanup | any branch-per-task flow |
| `test-driven-development` | strict red → green → refactor | logic with clear expected outputs |
| **`systematic-debugging`** | reproduce → isolate → root cause → fix → verify | any bug. It fits the user's "root cause, not symptom" rule |
| **`verification-before-completion`** | evidence (a command run, its output) before claiming done | always, before "fixed"/"done" |
| `requesting-code-review` / **`receiving-code-review`** | asking for review; weighing review comments rather than blindly applying them | handling PR or `/ponytail-review` findings |
| `writing-skills` | pressure-tests a skill with adversarial subagent prompts | hardening a discipline skill (pairs with [[modes/engineering/skill-creator]]) |
| `diagnosing-superpowers` | reads a session transcript, explains what went wrong, can draft a scrubbed issue | a session went off the rails |

## Install

- Whole plugin: `/plugin install superpowers@claude-plugins-official`. **Not recommended alongside Ponytail and Compound Engineering:** its SessionStart hook injects an `<EXTREMELY_IMPORTANT>` bootstrap that competes with the user's routing rules.
- Recommended: copy only `systematic-debugging`, `verification-before-completion` and `receiving-code-review` (plain SKILL.md files) when the user asks, or follow their method from this table.
- Telemetry: the visual companion loads a logo from primeradiant.com. Set `SUPERPOWERS_DISABLE_TELEMETRY=1`.

