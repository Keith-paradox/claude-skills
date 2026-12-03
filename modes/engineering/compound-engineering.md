---
name: compound-engineering
domain: engineering
description: Every's Compound Engineering plugin — brainstorm → plan → build → multi-agent review → compound loop that writes each review's findings back into searchable project docs, plus the autonomous /lfg mode.
source: https://github.com/EveryInc/compound-engineering-plugin
license: see repo (verify before redistribution)
updated: 2026-10-19
---

# Compound Engineering (Every)

**Repo**: github.com/EveryInc/compound-engineering-plugin (25.6k+ stars). Maintainer: Every (every.to), maker of Cora. Works as a Claude Code plugin; also ships for Codex, Cursor and other agent hosts (14 total).

## Install

```bash
/plugin marketplace add EveryInc/compound-engineering-plugin
/plugin install <name-from-marketplace-listing>   # run marketplace add first, then pick the listed plugin — don't guess the id
```

## The loop

1. **Brainstorm** — explore the problem space before committing to an approach.
2. **Plan** — turn the brainstorm into a concrete implementation plan.
3. **Build** — implement the plan.
4. **Multi-agent review** — a review gate run by multiple agents, not a single pass.
5. **Compound** — the review's findings and decisions get written back into searchable project docs, so the next similar task starts from accumulated knowledge instead of zero. This is the plugin's actual differentiator over a one-shot review.

## Autonomous mode

`/lfg "<task description>"` chains plan → implement → multi-agent review → opens a PR, without a human in the loop between steps. Treat it like ralph-wiggum's iteration loop or Superpowers' pipeline: fine for well-scoped work, risky to leave unattended on anything with real blast radius.

## Use this instead of…

- A bare `/code-review` pass when the finding should persist as project doctrine, not just get fixed once.

## Pitfalls

- ~29–36 skills/agents/commands ship in the bundle; don't assume a command name without checking `/help` after install — the exact command set wasn't independently re-verified command-by-command for this entry.
- `/lfg` opens a PR autonomously. Don't point it at a repo or branch where an unreviewed PR landing is a problem.

## Reference

- [[modes/engineering/SKILL]]
