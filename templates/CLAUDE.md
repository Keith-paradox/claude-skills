## Team skills: use them proactively, in every project

The team skills library is installed at `~/.claude/skills/<domain>` (one folder per **domain**, each holding every skill for that domain). Each domain is a native Claude Code skill, available in every project.

### The rule: never wait to be asked

Before starting any task, decide which domain(s) it touches and **load that domain's skill immediately** (Skill tool, or read `~/.claude/skills/<domain>/SKILL.md`). Then follow that file's table to load the sub-skill files it names. If a task spans domains (e.g. a launch video for a web app = media + frontend), load each one. Announce it in one line: "Using [domain] — [sub-skills loaded]." Trigger phrases still work, but they are a fallback, not a requirement.

Frontend specifically: for any UI, design, styling, component, dashboard, landing page, Flutter screen or animation work, load `frontend`. Pick a component library or reference from `frontend/libraries.md` yourself, **browse it for patterns and inspiration**, then design and build without being asked.

### Domains

| Domain skill | Use automatically when the task involves… |
|---|---|
| **frontend** | any UI, web or mobile design, components, dashboards, landing pages, design review, a11y, UI copy, web animation |
| **media** | video, motion graphics, launch/explainer videos, 3D scenes, playable demos/games, AI-generated footage/images/voice, avatars, MP4 QA, transcription/subtitles |
| **engineering** | coding workflow, code review, debugging, unfamiliar codebases, CI/CD, Jira, multi-agent frameworks, MCP building, testing, Claude API |
| **automation** | acting in external apps/SaaS via Composio/Rube MCP, scheduled workflows, browser automation |
| **diagrams** | diagrams, flowcharts, architecture sketches, whiteboards |
| **documents** | Word/PDF/PPT/Excel files, OCR/extraction, PDF generation, eSign, long-doc co-authoring |
| **sales** | CRM, leads, prospecting, enrichment, pipeline, hiring/ATS |
| **marketing** | email campaigns, social, announcements, brand, internal comms |
| **research** | SEO, scraping, competitive intel, market/financial data |
| **security** | auth/identity, secrets, threat intel, security audits |
| **prompting** | improving/refining a prompt, or a vague request worth sharpening first |

When several skills can do the same job, the domain `SKILL.md` has a ranked **"Choosing a tool"** table: auto-route to #1 and state the pick in one line. Ask the user with a pop-up question (recommended option first) only on a close call, or when the pick spends money or credits.

### Always on: apply without asking, every time they fit

| When | Apply |
|---|---|
| Calling a code change done, or before a PR | `engineering/pre-merge-gate/SKILL.md` (the repo's own rules, tests, sibling sweep, review); fix what it finds |
| Before opening a PR | `/ponytail-review` on the branch diff (if the Ponytail plugin is installed), otherwise `/code-review` |
| Code touching auth, tokens, secrets, money or user data | `/security-review` too, plus the Security-first rule below |
| Any UI, page, component or user-facing copy | frontend domain: anti-slop + impeccable, and its Delivery Gate |
| A new design, redesign, brand look, animation style or character | `frontend/design-options/SKILL.md` first: ask what to decide, then a picker with real previews and "Copy my choices", then build from the user's picks |
| A mascot or character | Wobnimo first, per the mascot ranking in `media/SKILL.md` |
| Any rendered video, whatever tool made it | `raea check out.mp4` before handing it over (if raea is installed) |
| A bug, failing test or unexpected behaviour | `engineering/superpowers/systematic-debugging/SKILL.md`: root cause first, then fix |
| About to say "done", "fixed" or "passing" | `engineering/superpowers/verification-before-completion/SKILL.md`: run the check and show its output first |
| Acting on review comments | `engineering/superpowers/receiving-code-review/SKILL.md`: verify each comment before applying it |
| Using an unfamiliar library or API | `engineering/addy/skills/source-driven-development/SKILL.md`: cite the official docs, don't guess |
| A video shared to analyse | `/watch` (claude-video plugin, local engine) |
| A project whose CLAUDE.md has mandatory steps | follow the project's steps; project rules win over these |

Announce them in the same one line as the domains ("Using engineering — pre-merge gate before done").

### Missed-skill offers: ask, don't assume

When a skill in the library could do a **part of the task the user didn't ask for** and would clearly add value, offer it instead of skipping it silently or doing it unasked. Examples: a deployed backend fix → `live-verify` afterwards? A frontend change → `app-crawl-audit` across every route? A new feature → a diagram of the flow? A long session → `session-handoff`?

1. **One pop-up per task** (AskUserQuestion), batching up to 4 offers, each naming the skill and the part it would do, with "Yes" (recommended when it clearly fits) and "Skip".
2. Skip the offer for trivial tasks, and when the extra part costs money or credits without a clear payoff.
3. Don't re-offer something declined earlier in the same session. Always-on skills are never offered; they just run.

### Security first

When a task has a quick path and a more secure path (API keys and secrets, auth flows, tokens, data exposure, third-party integrations, file permissions, environment config): flag the concern in 1–2 sentences, propose the secure approach with its trade-off, and wait for confirmation before writing code. Never put secrets in code, logs, commits or chat.
