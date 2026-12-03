---
name: gh-aw
domain: engineering
description: GitHub's own "Agentic Workflows" CLI extension — write issue-triage/PR-review/CI-investigation automations as Markdown, compile to sandboxed GitHub Actions jobs running Claude Code (or Copilot/Codex/Gemini/Pi) as the engine.
source: https://github.com/github/gh-aw
license: MIT
updated: 2026-11-09
---

# GitHub Agentic Workflows (gh-aw)

**Repo**: github.com/github/gh-aw (5.6k+ stars). Maintainer: GitHub (GitHub Next team). GA since 2026-10-28.

## Install

```bash
gh extension install github/gh-aw
```

## Core idea

A workflow is a Markdown file: YAML frontmatter picks the trigger (issue opened, PR opened, schedule, `workflow_dispatch`, …), the engine, and permissions; the Markdown body is the prompt the agent runs on. `gh aw compile` turns it into a normal `.github/workflows/*.yml` — nothing proprietary runs at execution time, it's standard GitHub Actions.

```bash
gh aw new triage-issues.md
# edit triage-issues.md: frontmatter + prompt
gh aw compile
git add .github/workflows/triage-issues.yml
```

## Safe-output sandboxing

The agent job itself has no write access to the repo or the GitHub API by default — it can read code, issues, and CI logs, but any actual write (post a comment, apply a label, open a PR, push a commit) is declared as a separate "safe output" the workflow validates and executes narrowly, rather than the agent calling the GitHub API directly with full permissions. This is the first-party answer to "don't let an unattended CI agent do something irreversible" — treat it as a requirement to design around, not a formality to work past.

## Use this instead of…

- A hand-rolled label-matching GitHub Action, when the triage/review decision needs real reasoning over the issue/PR content, not a keyword match.
- Running `/ponytail-review` or a plugin review command locally on every PR — gh-aw runs unattended in CI on every matching event, no session open.

## Use something else instead when…

- The task needs a human driving interactively — this is for unattended, scoped CI jobs, not a substitute for ponytail or [[modes/engineering/compound-engineering]]'s human-in-the-loop review.
- A full autonomous multi-step build loop is wanted (local Stop-hook loop) instead; gh-aw's sandboxing model assumes narrow, single-purpose workflows.

## Pitfalls

- Engine choice is per-workflow — don't assume Claude Code is the default; set it explicitly in frontmatter.
- Safe-output jobs need their own permission scoping reviewed before merging a new workflow — an overly broad safe-output job defeats the sandboxing.
- Compiled workflows are checked-in YAML like any other Action — review the diff of `gh aw compile`'s output before merging, the same as any generated code.

## Reference

- [[modes/engineering/SKILL]]
- [[modes/engineering/ponytail]]
- [[modes/engineering/compound-engineering]]
