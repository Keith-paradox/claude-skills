---
name: mengto-skills
domain: engineering
description: MengTo/Skills, workflow half. 8 vendored skills - iterate-until-verified loops, score-to-target rubric rounds, audit-verify-explain in plain language, progress screenshots, ship-change guardrails, GitHub publishing, article-to-skills conversion and Apple-platform profiling.
source: https://github.com/MengTo/Skills
license: MIT
updated: 2026-12-03
---

# MengTo/Skills: engineering half (Meng To)

Meng To's designer skill collection (MIT), pinned at commit `d84065d` (2026-12-03). Vendored at [mengto/](mengto/) (see `mengto/NOTICE.md`). **Not** linked as native skills. Web-design skills live in [[modes/frontend/mengto-skills]]; 3D, games, illustration and video in [[modes/media/mengto-skills]]. Written for Codex: read "subagents/threads" as the Agent tool and "the Codex browser" as Playwright.

## Everything it does, and when to pick it

| Capability | Skill | Pick it when… |
|---|---|---|
| Loop until verified | `codex/iterate-until-verified` | A long task the user wants fanned out to independent reviewers and looped until it passes. #2 after verification-before-completion, which stays always on |
| Score to a target | `workflow/workflow-score-to-target` | The user says "get it to 8/10" or "bring everything under 6 up": anchored rubric, score, improve, re-score per round |
| Audit and explain simply | `codex/audit-verify-explain-grade-5` | The user wants a claim or change checked with evidence and explained in grade-5 language |
| Progress screenshots | `workflow/workflow-progress-screenshots` | Visual work: send start, key-moment and result screenshots as files without being asked (SendUserFile) |
| Ship-change guardrails | `workflow/workflow-ship-change` | Release-note-with-pictures habit for a change. #2 under pre-merge-gate and the project's own CLAUDE.md, which always win |
| Publish a project to GitHub | `codex/publish-project-to-github` | Package a finished local project as a repo with README, preview and Pages. Public push is outward-facing: confirm with the user first |
| Article → skills | `codex/article-prompts-to-skills` | Turn an article or prompt pack into several focused skills. skill-creator stays #1 for making one skill |
| Apple-platform profiling | `codex/performance-profiling` | iOS/macOS hangs, memory, launch time via Instruments/MetricKit (Flutter iOS builds included); needs a Mac |
