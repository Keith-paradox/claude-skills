---
name: ponytail
domain: engineering
description: Ponytail, the "laziest senior dev in the room". Write only what the task needs, reuse before writing, and never cut validation, security or a11y. Plus diff/repo review, audit and tech-debt ledger commands.
source: https://github.com/DietrichGebert/ponytail
license: MIT
updated: 2026-10-11
---

# Ponytail (write less code, review harder)

**Repo**: github.com/DietrichGebert/ponytail (about 160k stars, MIT). **Install it globally** as a Claude Code plugin (tested with v5.1.0, user scope). Once installed it is active in every session at `full` level by default.

## The rule

Write only what the task needs. Before writing new code, reuse in this order: **existing project code → platform/stdlib features → an existing dependency → new code**. Never remove validation, error handling, security or accessibility to save lines. The goal "was never fewest tokens". Leave a `shortcut:` comment wherever you deliberately take a known shortcut, so the debt is trackable.

## Commands

| Command | Does |
|---|---|
| `/ponytail lite\|full\|ultra\|off` | set intensity (`off` disables it for the session) |
| `/ponytail-review [uncommitted\|staged\|branch\|<PR link>]` | review a diff for bugs, security, missing tests, slow paths, and what to cut |
| `/ponytail-audit` | same review across the whole repo, ranked by priority |
| `/ponytail-debt` | collect `shortcut:` comments into a debt ledger |
| `/ponytail-gain` | benchmark scoreboard |
| `/ponytail-help` | quick reference |

## Install (already done here; for other machines)

```bash
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
# Non-skill agents: copy AGENTS.md into the project
```

Install only from `DietrichGebert/ponytail` (GitHub) or `@dietrichgebert/ponytail` (npm). The project never ships `.exe`/`.dll`.

## How it fits with the other domains

- **Frontend**: Ponytail's "reuse first" matches the library-first rule in `modes/frontend/libraries.md` (pull a registry component instead of hand-rolling). But Ponytail never overrides anti-slop's Delivery Gate or the a11y rules. Its own rule says not to cut a11y.
- **Overlap**: the Karpathy behavioral rules (`wiki/skills/karpathy-behavioral-rules`) also say "write less". With Ponytail installed, treat it as the single owner of that rule.
- **Review stacking**: on a UI diff, run `interface-review` (frontend) for design correctness and `/ponytail-review` for code. Merge both into one ranked report.

## Hooks it installs (so you know what runs)

`SessionStart`, `SubagentStart` and `UserPromptSubmit` run local Node scripts from the plugin cache. They inject the mode instructions and track the level. There are no network calls. To disable: `claude plugin disable ponytail@ponytail`.

## Pitfalls

- `ultra` can be too terse for exploratory or prototype work, and for teaching code. Drop to `lite`.
- Benchmarks (-53% code, -41% time; 39 tasks × 5 runs) are the author's own. Some README claims ("zero bugs, zero CVEs") are jokes.
- On Cursor, only level switching works. On Windsurf, Cline and Copilot the rules load but the commands don't.
