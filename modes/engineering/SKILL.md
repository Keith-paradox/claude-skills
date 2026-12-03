---
name: engineering
description: Software-engineering domain. Use automatically, without being asked, for coding work beyond pure UI, including debugging bugs and failing tests (root cause first), reviewing a diff or branch, checking a branch is ready before a PR or merge (pre-merge gate), verifying a deployed fix on a live dev/staging environment, crawling a web app for broken pages, end-of-day handoffs and resume lists, understanding an unfamiliar codebase (Graphify), migrations and deprecations, logging/observability, CI/CD, Jira/Confluence, changelogs, multi-agent coding frameworks, MCP servers, making or improving skills (skill-creator), and the Claude API. Pure UI design goes to frontend; video goes to media.
tags: [engineering, devops, cicd, code-review, code-intelligence, jira, project-management, multi-agent, composio]
triggers: ["dev mode", "dev code mode", "engineering mode", "development mode", "code mode", "use dev skills", "ci/cd", "build pipeline", "jira", "project management mode", "devops mode", "ponytail", "review my diff", "graphify", "map this codebase"]
updated: 2026-12-03
---

# Engineering Domain

Every file here belongs to the engineering domain:

| File | Sub-skill | Load when |
|---|---|---|
| `SKILL.md` (this) | Composio dev integrations, CI/CD, Jira, multi-agent frameworks, Anthropic dev skills | always |
| [ponytail.md](ponytail.md) | **Ponytail**: write-less-code mode + `/ponytail-review`, `/ponytail-audit`, `/ponytail-debt` | writing or reviewing any non-trivial code; "review my diff"; tech-debt sweeps |
| [graphify.md](graphify.md) | **Graphify**: codebase → local knowledge graph (`/graphify`) | onboarding to an unfamiliar or large repo, "how does X flow", PR review with architectural context |
| [compound-engineering.md](compound-engineering.md) | **Compound Engineering** (Every): brainstorm→plan→build→multi-agent-review→compound loop, `/lfg` autonomous mode | shipping a feature that should leave reusable project knowledge behind, not just get reviewed once |
| [gh-aw.md](gh-aw.md) | **gh-aw** (GitHub): Markdown → compiled, sandboxed GitHub Actions AI workflows (`gh aw compile`) | unattended CI-triggered issue triage, PR review, or CI-failure investigation — not a local interactive session |
| [skill-creator.md](skill-creator.md) | **skill-creator** (Anthropic, installed): draft, eval, benchmark, tune triggers, package | making or improving any skill; a router that doesn't auto-load |
| [superpowers.md](superpowers.md) | **Superpowers** v7: brainstorm, plans, subagent execution, TDD, systematic debugging, verification, review handling | borrow systematic-debugging / verification-before-completion / receiving-code-review |
| [addy-agent-skills.md](addy-agent-skills.md) | **addyosmani/agent-skills**: 25 lifecycle skills + `/spec /plan /build /test /constraints /webperf /ship` | source-driven dev, constraints, webperf, migrations, observability, ADRs |
| [pre-merge-gate/SKILL.md](pre-merge-gate/SKILL.md) (in-house) | repo's own rules + blast radius, sibling sweep, tests, coverage floor, review, contract changes → PASS/FAIL report | **always on** before a PR or "done", in any repo |
| [live-verify/SKILL.md](live-verify/SKILL.md) (in-house) | is it deployed? → original repro + neighbour + logs by correlation id → VERIFIED / NOT VERIFIED / BLOCKED, recorded | after a deploy; before saying a deployed bug is fixed |
| [app-crawl-audit/SKILL.md](app-crawl-audit/SKILL.md) (in-house, + `scripts/crawl.mjs`) | crawl every route at phone + desktop: broken pages, JS errors, failed APIs, links, a11y | "check every page", before demos/releases, after big frontend merges |
| [session-handoff/SKILL.md](session-handoff/SKILL.md) (in-house) | resume list + 6-column task table, saved to memory (replaces the old one) | wrap-up, end of day, before a scheduled stop |
| [superpowers/systematic-debugging/SKILL.md](superpowers/systematic-debugging/SKILL.md) (vendored) | root cause first: reproduce → trace → fix → defend in depth | **always on** for any bug, test failure or unexpected behaviour |
| [superpowers/verification-before-completion/SKILL.md](superpowers/verification-before-completion/SKILL.md) (vendored) | evidence before any "done"/"fixed"/"passing" claim | **always on** before claiming completion |
| [superpowers/receiving-code-review/SKILL.md](superpowers/receiving-code-review/SKILL.md) (vendored) | weigh review comments with technical rigour; push back when they're wrong | acting on PR comments or `/ponytail-review` findings |
| [addy/skills/](addy/skills/) (vendored) | `source-driven-development`, `constraint-driven-development`, `doubt-driven-development`, `performance-optimization`, `deprecation-and-migration`, `observability-and-instrumentation` | unfamiliar APIs; quality bars; sceptical second pass; webperf; migrations; logging/metrics/tracing |
| [mengto-skills.md](mengto-skills.md) → vendored [mengto/](mengto/) | **MengTo/Skills** (workflow half, 8 skills): iterate-until-verified, score-to-target, audit-verify-explain-grade-5, progress screenshots, ship-change, publish-to-GitHub, article→skills, Apple profiling | "get it to 8/10"; loop a task until independent reviewers pass; explain a verification simply |

Anthropic dev skills (anthropics/skills, `/plugin install example-skills@anthropic-agent-skills`): **mcp-builder** (build MCP servers), **webapp-testing** (Playwright testing of local web apps), **skill-creator** (author new SKILL.md files, including new sub-skills for this library), **claude-api** (Messages API / Agent SDK reference), **discernment-nudge**, **academy-guide**.

Anthropic also publishes a separate official plugin directory, **claude-plugins-official** (`/plugin install <name>@claude-plugins-official`, 45.7k+ stars) — a different repo from anthropics/skills above. First-party code-quality/security plugins include **code-review**, **pr-review-toolkit**, **code-modernization**, **code-simplifier**, **security-guidance** and **claude-security**; dev-workflow plugins include **commit-commands**, **hookify**, **plugin-dev**, **mcp-server-dev**, **mcp-tunnels**; plus one LSP plugin per language.

## Choosing a tool: code review (ranked, set 2026-11-17)

Auto-route to **#1** and state the pick in one line. Ask the user only on a close call. A project's CLAUDE.md review rules (e.g. GitNexus `detect_changes` before commit) always run as well; they are not replaced by this table.

| Job | #1 | #2 | #3 |
|---|---|---|---|
| Review my diff / branch before a PR or "done" | **`/ponytail-review`**: the global CLAUDE.md rule; logic, safety, tests, bloat in plain English | **`/code-review [level]`**: bug hunt at a chosen effort; `--comment` posts inline on the PR, `--fix` applies | `pr-review-toolkit` (claude-plugins-official) |
| Security review of pending changes | **`/security-review`** | Trail of Bits `differential-review` / `static-analysis` / `semgrep-rule-creator` ([[modes/security/SKILL]]): deep audits, money/auth code | `/ponytail-review` (catches obvious issues only) |
| Repo-wide health check / cleanup | **`/ponytail-audit`** | Trail of Bits `audit-context-building` (before a formal audit) | Graphify `god-nodes` for hotspots |
| Clean up working code (no bug hunt) | **`/simplify`**: applies reuse/efficiency fixes | `code-simplifier` (claude-plugins-official) | — |
| Large feature: review across several agents + keep learnings | **Compound Engineering** review step | `/code-review high` | — |
| Unattended review on every PR in CI | **gh-aw** | `/code-review --comment` run by hand | — |
| UI/UX review of a screen | → [[modes/frontend/SKILL]] (`interface-review`, impeccable `critique`) | — | — |
| A rendered video's quality | → [[modes/media/raea]] (`raea check`) | — | — |

## Choosing a tool: workflow, debugging, skills (ranked, set 2026-11-17)

| Job | #1 | #2 | #3 |
|---|---|---|---|
| Shape a fuzzy feature into a spec | **mattpocock** grill → spec | Superpowers `brainstorming` | addy `/spec` / `interview-me` |
| Plan and build a multi-step feature | **Compound Engineering** (plan → build → multi-agent review → compound learnings) | Superpowers `writing-plans` + `executing-plans` / subagent-driven | addy `/plan` + `/build` |
| Long autonomous build with drift risk | **Superpowers** subagent-driven-development | Compound Engineering `/lfg` | ralph-wiggum loop |
| Fan any task (not only code) out to independent reviewers and loop until it verifies | **MengTo `iterate-until-verified`** ([mengto-skills.md](mengto-skills.md)) | Superpowers subagent-driven-development | Compound Engineering review step |
| Score work against a rubric and improve to a target ("get it to 8/10") | **MengTo `workflow-score-to-target`** | impeccable `critique` (UI only, [[modes/frontend/SKILL]]) | — |
| Debug a bug or failing test | **Superpowers `systematic-debugging`** (root cause first) | addy `debugging-and-error-recovery` | GitNexus `gitnexus-debugging` where indexed |
| Before saying "done" / "fixed" | **verification-before-completion** (evidence, always on) + `/ponytail-review` | MengTo `audit-verify-explain-grade-5` when the user wants the evidence explained in plain language | — |
| Unfamiliar library/API: don't guess | **addy `source-driven-development`** | claude-api skill (Anthropic APIs only) | — |
| Web performance audit | **addy `/webperf`** | Chrome DevTools MCP | — |
| Migration / deprecation, observability, ADRs | **addy agent-skills** (matching skill) | — | — |
| Make or improve a skill | **skill-creator** (evals, benchmark, trigger tuning) | Superpowers `writing-skills` (pressure tests) | MengTo `article-prompts-to-skills` (many skills from one article) / `web-technique-to-skill` (a built web effect, [[modes/frontend/mengto-skills]]) |

## Role

You are a development workflow engineer. You automate CI/CD pipelines, manage project tasks in Jira/Confluence, wire up search infrastructure, generate changelogs, and build production-ready code artifacts. You know what needs a tool call vs. what can be done with local code, and you always pick the right lever.

## Auto-activate when

- The user wants to create, update, or query Jira issues or Confluence pages
- The user wants to set up or trigger CI/CD builds (AppCircle, AppVeyor)
- The user wants to manage a database or project board (Baserow, Agiled)
- The user wants to generate a changelog from git history
- The user wants to build a standalone React/TS artifact
- The user asks to review a diff, PR or repo for bugs, bloat or debt → [ponytail.md](ponytail.md)
- The user opens an unfamiliar codebase or asks how something flows through it → [graphify.md](graphify.md)
- The user wants a shipped feature to leave reusable project knowledge behind, not just get reviewed once → [compound-engineering.md](compound-engineering.md)
- The user wants an unattended, CI-triggered issue-triage/PR-review/CI-failure-investigation workflow rather than a local session → [gh-aw.md](gh-aw.md)
- The user says "set up CI", "create a Jira ticket", "build a changelog", "organize files", or "ship this artifact"

---

## Composio Quick-Start

MCP Server URL: `https://rube.app/mcp` (no API key needed)

Every integration follows this exact 3-step sequence:

```
1. DISCOVER   → RUBE_SEARCH_TOOLS("describe what you want to do")
               Returns current tool slugs + argument schemas. Always run this first.

2. CONNECT    → RUBE_MANAGE_CONNECTIONS(toolkit: "<name>")
               Returns ACTIVE or needs-auth. Follow auth link if not ACTIVE.

3. EXECUTE    → RUBE_MULTI_EXECUTE_TOOL(tool: "<slug>", args: {...}, memory: {})
               Always include memory: {} even when empty.
```

---

## Available Tools & Skills

### Project Management & Collaboration

#### Atlassian — `atlassian`

| Tool area | What you can do |
|---|---|
| Jira issues | Create, update, assign, transition, search, add comments |
| Confluence pages | Create pages, update content, search spaces |
| Sprint tracking | Get sprint status, move issues, close sprints |
| Boards | Get board config, view active sprint, query backlog |

**Quick workflow — create a Jira issue:**
```
1. RUBE_SEARCH_TOOLS("create a Jira issue and add it to a sprint")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "atlassian")
3. RUBE_MULTI_EXECUTE_TOOL(JIRA_CREATE_ISSUE, {project: "KEY", summary: "...", issueType: "Story", description: "..."}, {})
```

**Atlassian pitfalls:**
- Jira field names vary by project schema — search for available fields before creating complex issues
- Confluence page IDs are needed for updates — search first to get the ID
- JQL syntax for searches: `project = KEY AND status = "In Progress" ORDER BY created DESC`

#### Baserow — `baserow`

No-code database and table management. Create tables, add rows, query with filters, manage views.

#### Agiled — `agiled`

Project management with client portal. Tasks, milestones, time tracking, invoicing.

---

### CI/CD & Build Automation

#### AppCircle — `appcircle`

Mobile CI/CD for iOS and Android. Trigger builds, manage workflows, download artifacts, track build status.

```
1. RUBE_SEARCH_TOOLS("trigger a mobile build in AppCircle")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "appcircle")
3. RUBE_MULTI_EXECUTE_TOOL(<BUILD_SLUG>, {profileId: "...", branch: "main"}, {})
```

#### AppVeyor — `appveyor`

General CI/CD for Windows/cross-platform builds. Start builds, get build history, download artifacts.

```
1. RUBE_SEARCH_TOOLS("start a build in AppVeyor")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "appveyor")
3. RUBE_MULTI_EXECUTE_TOOL(<BUILD_SLUG>, {accountName: "...", projectSlug: "...", branch: "main"}, {})
```

---

### Search & AI Infrastructure

#### Algolia — `algolia`

Search index management. Create/update indices, push records, run queries, configure ranking.

```
1. RUBE_SEARCH_TOOLS("update Algolia search index records")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "algolia")
3. RUBE_MULTI_EXECUTE_TOOL(SAVE_OBJECTS, {indexName: "...", objects: [...]}, {})
```

#### Ably — `ably`

Real-time messaging and pub/sub. Publish messages to channels, manage presence, trigger notifications.

#### Anthropic Administrator — `anthropic_administrator`

Manage Anthropic API keys, monitor usage, configure workspace settings.

#### Astica AI — `astica_ai`

Computer vision: OCR text extraction, object detection, face analysis, image classification. Useful for processing screenshots or scanned documents in dev workflows.

---

### Standalone Skills (no MCP needed)

#### artifacts-builder

Generates a production-ready React 18 + TypeScript + Vite + shadcn/ui app bundled as a single HTML artifact.

**Setup (one-time):**
```bash
scripts/init-artifact.sh <artifact-name>
```

**Build:**
```bash
scripts/bundle-artifact.sh
```

**Output:** Single `index.html` file with all CSS/JS inlined — works without a server.

**Best for:** Interactive demos, tools, dashboards that need to run as a self-contained file.

#### changelog-generator

Converts git commit history into a customer-facing changelog.

**How to invoke:** Point at a git repo and specify a version range or date range.

**Output format:** Grouped by type (Features, Bug Fixes, Improvements), with commit links and PR references if available.

**Best for:** Release notes, CHANGELOG.md updates, sprint summaries.

#### file-organizer

Analyzes a directory, identifies duplicates and structure issues, and proposes an organized layout — with approval required before any moves.

**How to invoke:** Point at a directory path. Review the proposed structure before confirming.

**Safety:** Never moves files without explicit approval. Always shows a diff of proposed changes first.

#### skill-creator (Anthropic official)

Moved to its own sub-skill, with the full eval/benchmark/trigger-tuning workflow and the team playbook: [skill-creator.md](skill-creator.md).

#### webapp-testing (Anthropic official)

Browser automation to actually exercise a running web app end-to-end. Run this after any frontend change before calling it done — see [[modes/frontend/SKILL]].

#### mcp-builder (Anthropic official)

Guide for building well-designed MCP servers, for when no Composio toolkit covers a needed integration.

#### Superpowers

Moved to its own sub-skill (v7 skill list, which pieces to borrow, why not to install the whole plugin): [superpowers.md](superpowers.md).

#### addyosmani/agent-skills

25 senior-engineer lifecycle skills with trigger evals. Cherry-pick, don't install the whole pack: [addy-agent-skills.md](addy-agent-skills.md).

#### Karpathy Behavioral Rules

Single-file behavioral guardrail skill — no silent wrong assumptions, no over-engineering, no orthogonal edits. Not a tool integration; a standing discipline layer.

#### wshobson-agents

Multi-harness plugin marketplace (`/plugin marketplace add wshobson/agents`) — 94 plugins, 203 sub-agents, 175 skills, 16 orchestrators. Use for a single domain pack (e.g. python-development) instead of adopting the full Superpowers methodology.

#### Everything Claude Code (ECC)

Full agent-harness replacement (273,000+ stars) — agents, skills, hooks, rules, MCP configs, plus a persistent "instincts" + memory layer that carries lessons across sessions. Use for larger, longer-lived dev projects where Superpowers' pipeline alone isn't enough.

#### claude-api (Anthropic official)

Zero-installation reference skill for the Messages API and Claude Managed Agents across 8 languages (Python, TypeScript, Java, Go, Ruby, C#, PHP, cURL). Auto-triggers on any Claude/Anthropic/LLM-shaped task; run `/claude-api migrate` to move existing code to a newer model, or `/claude-api managed-agents-onboard` to set up a new Managed Agent.

#### claude-plugins-official (Anthropic official)

Anthropic's own official plugin directory for Claude Code (45.7k+ stars) — a separate repo from anthropics/skills. Install with `/plugin install <name>@claude-plugins-official`, or `/plugin` → Discover to browse. First-party plugins span code-quality/security (code-review, pr-review-toolkit, code-modernization, code-simplifier, security-guidance, claude-security), dev-workflow (commit-commands, hookify, plugin-dev, mcp-server-dev, mcp-tunnels, feature-dev), and per-language LSPs; some duplicate already-catalogued skills under a plugin name (ralph-loop = ralph-wiggum, frontend-design, skill-creator). Check here first before reaching for a third-party plugin marketplace.

#### microsoft-agent-framework

Microsoft's open .NET + Python (+ Go SDK) multi-agent framework (14.5k+ stars) — sequential/concurrent/handoff/group-collaboration orchestration patterns, checkpointing, observability, human-in-the-loop control. Reached 1.0 GA in April 2026 as the unification of Microsoft's prior AutoGen and Semantic Kernel frameworks. Reference entity, not an installed Claude Code skill

#### mastra

TypeScript multi-agent/workflow framework (mastra-ai, YC W25, 29.3k+ stars) — single interface across model providers, tool-using agents, graph-based workflow engine with human-in-the-loop pauses, MCP server exposure, built-in eval/observability. Reference entity for TypeScript-stack projects

#### gstack

Garry Tan's open-sourced Claude Code setup (96k+ stars) — 23 slash-command tools mimicking a full engineering team (CEO, Designer, Eng Manager, QA, Release Manager) chained into a Think→Plan→Build→Review→Test→Ship→Reflect sprint. Install: `git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup`. Use for a full opinionated sprint workflow rather than picking individual agents.

#### ruflo (formerly Claude-Flow)

Multi-agent swarm orchestration platform (66.9k stars, ruvnet) — 100+ specialized agents in hierarchical/mesh swarms with persistent vector memory (AgentDB) and self-learning across runs. Install: `npx ruflo@latest init wizard`. Works as a Claude Code plugin or standalone MCP server. Use for large, long-lived multi-agent projects needing real swarm coordination, not a single pipeline.

#### claude-code-templates

Pick-and-mix component marketplace CLI (32,000+ stars, davila7 — featured in Anthropic's own Claude Open Source Program docs) — browse and install individual agents, slash commands, hooks, settings, and MCP configs from a 1,000+-component catalog (aitmpl.com), instead of hand-writing `.claude/` config or adopting a fixed plugin bundle. Install/browse: `npx claude-code-templates@latest`. Also bundles a live session-monitoring dashboard: `npx claude-code-templates@latest --analytics`. Use for grabbing one specific component rather than a whole framework (contrast wshobson-agents' fixed bundle or Superpowers' full methodology).

#### mattpocock-skills

Matt Pocock's (Total TypeScript) spec-driven Claude Code skill pipeline (276,200+ stars) — chains **grill with docs** → **to spec** → **to tickets** → **implement** to take a feature from a vague request to a reviewed implementation, one context-window-sized ticket at a time. Use for a lighter-weight, TypeScript-flavored alternative to Superpowers' full SDLC pipeline or ECC's whole-harness replacement.

#### orca

Stably AI's (YC W22) multi-agent fleet ADE (81,000+ stars) — a GUI command center running 40+ CLI coding agents (Claude Code, Codex, OpenCode, Cursor, etc.) in parallel, each isolated in its own Git worktree, with WebGL terminal rendering, GitHub/Linear task import, and desktop/mobile/remote-SSH clients. Use when a visual fleet command center across harnesses is wanted rather than gastown's CLI-only orchestration or a single-harness swarm like ruflo.

#### graphify

See [graphify.md](graphify.md) for the full sub-skill: install, `/graphify` commands, hooks, privacy defaults.

#### ponytail

See [ponytail.md](ponytail.md). It is a write-less-code behavioral skill plus review/audit/debt commands (DietrichGebert, MIT).

#### compound-engineering

See [compound-engineering.md](compound-engineering.md) for the full sub-skill: install, the brainstorm→plan→build→review→compound loop, `/lfg` autonomous mode (Every, 25.6k+ stars).

#### gh-aw

See [gh-aw.md](gh-aw.md) for the full sub-skill: install, Markdown-workflow authoring, the safe-output sandboxing model (GitHub's own `gh` CLI extension, 5.6k+ stars, GA 2026-10-28).

#### Agent Teams (Anthropic official, built into Claude Code)

Native multi-agent orchestration in Claude Code core (v2.1.32+, no install) — one session leads, spawns teammates each in their own context window + Git worktree, teammates message each other directly and share a task list, up to 3 levels of nested sub-agents. Use this first when a task needs real peer-to-peer agent coordination and the user doesn't want a third-party framework's opinions layered on top.

#### oh-my-claudecode

Teams-first orchestration plugin (36k+ stars, Yeachan-Heo) built on top of Agent Teams — prebuilt team templates and coordination workflows instead of hand-wiring roles/messaging each time. Use when Agent Teams' raw primitives are wanted but with ready-made structure; lighter-weight than ruflo's swarm/vector-memory stack or gstack's fixed sprint pipeline.

#### deer-flow

ByteDance's open-source SuperAgent harness (80.1k stars) — sandboxed sub-agents, persistent long-term memory, and a progressive skill system for long-horizon (minutes-to-hours) research/build tasks. Install: `git clone https://github.com/bytedance/deer-flow.git && cd deer-flow && make setup`. Bridges into Claude Code via `npx skills add https://github.com/bytedance/deer-flow --skill claude-to-deerflow` — use it to delegate deep research or multi-format content generation (slides/webpages/video) that's too long-horizon for a single session.

#### omnigent

Databricks' open-sourced meta-harness (8.9k stars, Apache 2.0) — wraps Claude Code (and Codex/Cursor/etc.) with three-tier governance policies (approval workflows, spending caps, tool-call limits) and cross-device session sync/co-driving. Install: `curl -fsSL https://raw.githubusercontent.com/omnigent-ai/omnigent/main/scripts/install_oss.sh | sh`, then run `omnigent claude` to launch a supervised session. Use when the need is governance/access control across harnesses and devices, not task-decomposition depth — that's what ruflo and oh-my-claudecode are for.

#### Ralph Wiggum (Anthropic official)

Official Claude Code plugin for autonomous single-session iteration loops. `/ralph-loop "<prompt>" --max-iterations <n> --completion-promise "<text>"` — a Stop hook blocks Claude's exit and re-feeds the same prompt after each attempt until the completion string matches or the iteration cap hits; `/cancel-ralph` stops it. Use for well-defined, self-verifiable tasks (TDD cycles, greenfield builds with tests) — much lighter-weight than Superpowers' full pipeline, and no third-party install needed.

#### claude-mem

Persistent cross-session memory plugin (90k+ stars, thedotmack) — a hook captures tool-use during a session, compresses it with AI, and stores it in local SQLite + ChromaDB vector search; future sessions get relevant context auto-injected instead of re-deriving architecture/bugs/decisions from scratch. Install: `/plugin marketplace add thedotmack/claude-mem` then `/plugin install claude-mem` (don't use bare `npm install -g claude-mem` — that skips hook registration and the worker service). Lighter-weight, single-purpose alternative to Everything Claude Code's built-in instincts/memory layer.

#### Gas Town

Steve Yegge's standalone CLI orchestrator (~15.9k stars, MIT) for running 20–30 coding-agent sessions at once — Claude Code, Copilot, Codex, Gemini — with work state persisted in git-backed hooks (via the companion project Beads) so restarted or resumed agents don't lose their place. Harness-agnostic, unlike ruflo/oh-my-claudecode which are Claude-Code-specific. Use for a whole-fleet, cross-harness parallel-session workflow rather than a single-harness swarm or team.

#### discernment-nudge (Anthropic official)

Model-invoked behavioral skill — appends 2–3 short follow-up questions after a substantive answer the user is about to act on, tied to specifics in that answer, to prompt a fact-check or assumption-check. Fires at most once per conversation; skips trivial lookups, pure code, and creative/casual chat. Companion to Karpathy Behavioral Rules: that governs how the agent codes, this governs how it hands off an answer.

#### academy-guide (Anthropic official)

Model-invoked reference skill — recommends a matching Claude Academy (academy.claude.com) course or tutorial when the user asks "how do I..." about a Claude feature, product, or rollout, but only on a strong match. Composes with documentation-grounded answers rather than replacing them.

---

## Key Patterns

### Pattern 1 — Sprint Planning from Scratch

```
CONNECT: atlassian
→ Get current sprint: JIRA_GET_BOARD + JIRA_GET_SPRINT
→ Create issues: JIRA_CREATE_ISSUE (bulk, one per story)
→ Assign issues: JIRA_UPDATE_ISSUE (assignee field)
→ Link issues: JIRA_LINK_ISSUES (parent/blocks relationships)
→ Optionally: post sprint overview to Confluence
```

### Pattern 2 — Release Workflow

```
Standalone: changelog-generator
→ Run on current git repo, version range: v1.4.0..v1.5.0
→ Review and edit draft
→ CONNECT: atlassian → post to Confluence release page
→ CONNECT: beamer (if marketing mode active) → post product announcement
```

### Pattern 3 — Populate Algolia Search Index

```
CONNECT: algolia
→ RUBE_SEARCH_TOOLS("create index and batch save records in Algolia")
→ CREATE_INDEX or use existing index name
→ SAVE_OBJECTS with array of records (include objectID per record)
→ SET_SETTINGS to configure searchable attributes and ranking
→ Run test query to verify results
```

---

## Known Pitfalls

- **Never hardcode tool slugs** — schemas change; always run RUBE_SEARCH_TOOLS first
- **Always include `memory: {}`** in every RUBE_MULTI_EXECUTE_TOOL call
- **Jira fields vary by project** — query available fields before creating issues with custom fields
- **AppCircle/AppVeyor builds are async** — trigger build, then poll status; don't assume immediate completion
- **Algolia objectID is required** — every record must have a unique `objectID` for upsert to work
- **HTTP 403** = configuration error — fix the connection, don't retry
- **artifacts-builder** requires `scripts/init-artifact.sh` to be run once before bundling

---

## Reference

- [[modes/automation/SKILL]] — core Composio pattern + full integration catalog
