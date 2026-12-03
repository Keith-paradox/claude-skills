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

## Catalogue (8 skills, generated from upstream frontmatter)

Paths are relative to this file. Open the skill's `SKILL.md` and follow it; its `references/`, `scripts/` and `demo/` sit beside it.

### codex: verification loops, publishing, skill-making, profiling (5)

| Skill | What it does |
|---|---|
| [article-prompts-to-skills](mengto/codex/article-prompts-to-skills/SKILL.md) | Convert an article, tutorial, or prompt pack into focused reusable AgentSkills, one independent capability per skill, with portable instructions, example prompts, working demos, preview… |
| [audit-verify-explain-grade-5](mengto/codex/audit-verify-explain-grade-5/SKILL.md) | Audit work, verify claims with concrete evidence, and explain the result in simple grade-5 language. |
| [iterate-until-verified](mengto/codex/iterate-until-verified/SKILL.md) | Apply a prompt-agnostic execution and verification loop to any substantial task while preserving the original request. |
| [performance-profiling](mengto/codex/performance-profiling/SKILL.md) | Guide performance profiling for Apple platform apps with Instruments, Xcode diagnostics, and MetricKit. |
| [publish-project-to-github](mengto/codex/publish-project-to-github/SKILL.md) | Package a finished local project into an intentional GitHub repository, create a strong README and visual preview, push it safely, configure a public GitHub Pages URL when the project is… |

### workflow: progress screenshots, scoring, shipping (3)

| Skill | What it does |
|---|---|
| [workflow-progress-screenshots](mengto/workflow/workflow-progress-screenshots/SKILL.md) | Show the user real screenshots of the work as it progresses, without being asked. |
| [workflow-score-to-target](mengto/workflow/workflow-score-to-target/SKILL.md) | Score work out of 10 against a clear rubric, then improve it round by round until every item reaches the target score the user named (for example "get it to 8 out of 10", "bring… |
| [workflow-ship-change](mengto/workflow/workflow-ship-change/SKILL.md) | Ship every change the way the user requires, with the guardrails. |

## Pitfalls

- `workflow-ship-change` says "commit only your own files" and wants a changelog entry per change: the project's own rules (its CLAUDE.md, GitNexus steps, CI cost habits) override it.
- Skipped upstream as Meng-only: `workflow-threads-manager`, `release-threeui-demo` (plus five non-engineering ones, listed in `mengto/NOTICE.md`).

