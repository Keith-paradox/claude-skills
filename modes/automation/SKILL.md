---
name: automation
description: Automation and integrations domain. Use automatically, without being asked, when a task means connecting to or acting in an external app or SaaS (Gmail, Slack, Notion, Sheets, HubSpot and 500+ others via Composio/Rube MCP), building scheduled or triggered workflows, or browser automation (browser-use, Stagehand, Skyvern, Playwright MCP). Also routes to the specialised domains (sales, marketing, research, documents, security, engineering).
tags: [automation, agents, composio, mcp, integrations, routing]
triggers: ["automation mode", "use agent skills", "agent mode", "use the skills", "automate", "I want to use the agent", "set up the agent", "connect to", "use composio"]
updated: 2026-11-30
---

# Automation Domain (Composio core pattern & routing guide)

## What This Skill Does

This is the foundation skill for all Composio automations. It contains the canonical 3-step Composio pattern and routes you to the right specialized mode based on your task domain.

**If you know your domain, go directly to the specialized mode — it's self-contained and more detailed.**

---

## Route to the Right Domain

| Your task | Use this mode |
|---|---|
| CRM, leads, sales pipeline, hiring | [[modes/sales/SKILL]] — "crm mode" / "sales mode" |
| Email campaigns, social posts, product announcements | [[modes/marketing/SKILL]] — "marketing mode" |
| SEO, web scraping, competitive research, financial data | [[modes/research/SKILL]] — "research mode" |
| CI/CD, Jira, project management, dev tooling, artifacts | [[modes/engineering/SKILL]] — "dev mode" / "dev code mode" |
| Auth, passwords, secrets, IP threat intelligence | [[modes/security/SKILL]] — "security mode" |
| Document parsing, PDF generation, eSignature, image AI, Word/Excel/PPT files | [[modes/documents/SKILL]] — "documents mode" |
| UI, web/mobile design, component libraries, web animation | [[modes/frontend/SKILL]] — any UI work |
| Video, motion graphics, avatars, transcription | [[modes/media/SKILL]] — any video/audio work |
| Diagrams, flowcharts, architecture sketches | [[modes/diagrams/SKILL]] — "draw a diagram" |
| Improve or refine a prompt | [[modes/prompting/SKILL]] — "improve my prompt" |

---

## The Composio Pattern — Canonical Reference

Every Composio automation uses this exact 3-step sequence. Never skip or reorder.

### MCP Server Setup

```
URL: https://rube.app/mcp
No API key needed for Rube MCP itself.
```

### Step 1 — Discover Tools

```
RUBE_SEARCH_TOOLS("natural language description of what you want to do")
→ Returns: current tool slugs + their argument schemas
→ CRITICAL: schemas change. Never hardcode slugs from memory. Always run this first.
```

### Step 2 — Verify Connection

```
RUBE_MANAGE_CONNECTIONS(toolkit: "<toolkit-name>")
→ Returns: connection status (ACTIVE | needs auth)
→ If not ACTIVE: follow the returned auth link, then recheck
→ Never execute tools against an unauthenticated connection
→ Find toolkit names at: composio.dev/toolkits
```

### Step 3 — Execute

```
RUBE_MULTI_EXECUTE_TOOL(
  tool: "<exact-slug-from-step-1>",
  args: { <exact-fields-from-step-1-schema> },
  memory: {}     ← always include, even when empty
)
→ Session IDs: reuse within a workflow; generate new ones for new workflows
→ Pagination: check responses for continuation tokens
→ HTTP 403: configuration error — do not retry, fix the connection first
```

---

## Full Integration Catalog (by domain)

| Domain | Mode | Toolkits |
|---|---|---|
| CRM & Sales | [[modes/sales/SKILL]] | apollo, attio, hubspot, salesforce, affinity, ashby, bench, bonsai |
| Marketing | [[modes/marketing/SKILL]] | active_campaign, benchmark_email, ayrshare, beamer, bannerbear |
| Research | [[modes/research/SKILL]] | ahrefs, alpha_vantage, benzinga, apify, agentql, agenty, bigml, bigpicture_io |
| Dev & Code | [[modes/engineering/SKILL]] | atlassian, baserow, agiled, appcircle, appveyor, algolia, ably, anthropic_administrator, astica_ai |
| Security | [[modes/security/SKILL]] | auth0, bitwarden, abuseipdb |
| Documents | [[modes/documents/SKILL]] | affinda, adobe, boldsign, api2pdf, all_images_ai, astica_ai |

### Standalone Skills (no MCP needed)

| Skill | Domain | How to invoke |
|---|---|---|
| **artifacts-builder** | Dev & Code | `scripts/init-artifact.sh <name>` then `scripts/bundle-artifact.sh` |
| **brand-guidelines** | Marketing | Reference color/font values inline |
| **canvas-design** | Marketing | Describe desired aesthetic → philosophy → render |
| **changelog-generator** | Dev & Code | Run on git repo; specify time/version range |
| **competitive-ads-extractor** | Research | Provide competitor name/domain |
| **content-research-writer** | Research | Provide topic and target audience |
| **file-organizer** | Dev & Code | Point at directory |
| **n8n-skills** | Automation | Build production n8n workflows via n8n-mcp for durable, schedule/webhook-triggered automations |
| **activepieces** | Automation | MCP-native alternative to n8n — 280+ integrations directly callable as MCP tools, with human-in-the-loop approval steps |
| **gws** | Automation | CLI/MCP exposing all Google Workspace APIs (Gmail, Calendar, Sheets, Drive) |
| **gogcli** | Automation | OpenClaw org's Google Workspace CLI/MCP — heavier agent-safety flags than gws (`--gmail-no-send`, `--wrap-untrusted`, dry-run plans). Install: `brew install openclaw/tap/gogcli` |
| **OpenClaw** | Automation | Self-hosted personal-assistant gateway (386.5k stars) — messaging-channel access (WhatsApp/Telegram/Slack/Discord/etc.), proactive scheduling, browser/device automation. Install: `curl -fsSL https://openclaw.ai/install.sh \| bash` |
| **Chrome Relay** | Research / Testing | Drives an already-logged-in Chrome session for sites needing an authenticated session |
| **agent-browser** | Research / Testing | Vercel Labs Rust CLI/MCP — drives a fresh, disposable Chrome/Safari instance via `@e#` element refs |
| **playwright-mcp** | Research / Testing | Microsoft's official MCP server — cross-engine (Chromium/Firefox/WebKit) browser control via Playwright |
| **browser-use** | Research / Testing | Standalone Python agent-loop framework (100k+ stars) — hand off a whole open-ended browsing task (observe→decide→act loop) rather than driving element-by-element. **browser-harness** (same vendor, 19k stars, MIT, alpha; now the engine inside the `browser-use` CLI) drives the user's real logged-in Chrome over the Chrome DevTools Protocol, with Python heredoc helpers that grow as the agent writes new ones, plus an MCP server. It has the lowest token use in its vendor's benchmark. Install: `uv tool install browser-use` → `browser-use skill install`; tick remote debugging in `chrome://inspect`. **Before first use, run `browser-harness telemetry disable` (or `BH_TELEMETRY=0`)**: by default it sends the scripts it ran and up to 20k characters of page output to PostHog. Use a dedicated Chrome profile, keep the community domain skills off (prompt-injection risk), and never run `profile-sync` (uploads your cookies). |
| **stagehand** | Research / Testing | Browserbase's TypeScript/Python/Go SDK (24.7k+ stars) — `act()`/`extract()`/`observe()` layered on Playwright; write a script mixing exact and AI-resolved steps for a recurring scrape/form-fill job |
| **browserbase-skills** | Research / Testing | Browserbase's own 18-skill Claude Code plugin bundle (3.8k+ stars) — ready-to-invoke `browser`, `browser-to-api`, `webmcp-gen`, `ui-test` and more; install `npx skills add browserbase/skills`. Reach for this over hand-writing a Stagehand script for a one-off "just go look at this site" task |
| **trigger-dev** | Automation | Trigger.dev's code-first durable-execution SDK (16.4k+ stars) — TypeScript function → durable, retrying, cron-scheduled task; self-hosted alternative to n8n/Activepieces when the job is a function, not a visual chain |
| **skyvern** | Research / Testing | Skyvern-AI's vision-based browser-automation agent (23.1k+ stars) — reads pages visually rather than via DOM selectors, for sites whose markup changes often or wasn't seen before |
| **sim** | Automation | Visual agent-native workflow canvas with built-in cron/interval Scheduled Tasks (simstudioai, 29.8k+ stars) — self-host or use sim.ai; agent/router/guardrail/evaluator blocks as first-class primitives |
| **vibium** | Research / Testing | WebDriver BiDi browser automation (VibiumDev, Jason Huggins — Selenium/Appium co-creator, 3.0k+ stars) — single-binary CLI/MCP server/client-library; the verification layer a coding agent reaches for to confirm its own change actually works, lighter-weight than a full Playwright/Stagehand setup |
| **LifeOS** | Automation | Daniel Miessler's Claude-Code-native personal AI harness (formerly PAI, 20.0k+ stars) — persistent-memory digital assistant that routes to custom skills and self-modifies from what it learns, plus a cron-based "Pulse" scheduler daemon. No messaging-channel reach yet (email/Discord/iMessage/Slack are roadmap only). Ranked by job in "Choosing a tool: personal assistant" below |

## Choosing a tool: browser automation (ranked, set 2026-11-17)

Auto-route to **#1** and state the pick in one line. Ask the user only on a close call, or before anything that logs in, posts or pays on their behalf.

| Job | #1 | #2 | #3 |
|---|---|---|---|
| Read a public page (no clicking) | **WebFetch** / [[modes/research/SKILL]] (Firecrawl) — not browser automation | agent-browser | — |
| Test or screenshot my own web app, verify a change works | **Playwright** (`require('playwright')`, or **playwright-mcp**); Anthropic `webapp-testing` skill | **vibium** (single binary, lighter) | agent-browser |
| One-off "go look at this site / try this flow" | **browserbase-skills** `browser` | playwright-mcp | agent-browser |
| Recurring scrape or form-fill, mixing exact and AI-resolved steps | **stagehand** | playwright script | browser-use |
| Open-ended task ("find and book…", many unknown pages) | **browser-use** | skyvern | stagehand `agent` |
| Site whose markup changes often or has no stable DOM | **skyvern** (vision) | browser-use | — |
| Needs the user's logged-in session | **Chrome Relay** (per-site scope) | browser-harness (whole browser, cheapest tokens; telemetry off, dedicated profile) | — |
| Turn a website into an API / MCP | **browserbase-skills** `browser-to-api` / `webmcp-gen` | — | — |

Full-page screenshot comes out blank, grey or cut off (lazy-loaded, scroll-animated, Framer, WebGL pages) → MengTo `stitched-full-page-capture` ([[modes/frontend/mengto-skills]]) on top of Playwright.

## Choosing a tool: workflow scheduler (split by job, set 2026-11-30)

n8n, Activepieces, Trigger.dev and sim all do "scheduled/triggered background automation" but fit different jobs — route by job, not by one ranking (Routing Rule 5, resolving the gap flagged 2026-11-17).

| Job | Pick | Why |
|---|---|---|
| Agent-native workflow with built-in guardrail/evaluator blocks, scheduled runs | **sim** | purpose-built agent-native canvas (Agent/Guardrails/Evaluator/Loop blocks as first-class primitives), not retrofitted onto a generic automation tool; 29.8k+ stars, Apache-2.0 |
| Broadest SaaS-integration catalog, visual no-code chain, biggest ecosystem | **n8n** | dominant OSS automation project by a huge margin (212.5k+ stars, 400+ nodes); license is source-available (Sustainable Use), not pure open-source — note this if redistribution matters |
| Fully open-source (MIT) alternative to n8n, simpler builder | **Activepieces** | MIT-licensed (n8n is not), ~200+ integrations, aimed at non-technical/vertical teams |
| Code-first: a TypeScript function needs to become a durable, retrying, cron/event-triggered task | **Trigger.dev**, self-hosted | code-first durable execution fits dev workflows directly in code. **Self-host only for now**: Trigger.dev Cloud disclosed a security incident (~Nov 1, 2026) exposing environment variables for a subset of hosted customer orgs — avoid the hosted Cloud tier for anything holding secrets (e.g. OAuth tokens) until a postmortem is published |

## Choosing a tool: Google Workspace access (split by job, set 2026-11-30)

gws, gogcli and Composio's Google Workspace toolkit all reach Gmail/Calendar/Drive but differ on guardrails and setup cost (resolving the gap flagged 2026-11-17).

| Job | Pick | Why |
|---|---|---|
| Autonomous agent needs hard rails (no accidental send, allowlisted commands) | **gogcli** | only one of the three with a dedicated send-blocking flag (`--gmail-no-send`), plus `--readonly`, `--enable-commands-exact` allowlisting, `--wrap-untrusted`, dry-run plans and baked-in safety profiles; `gog mcp` defaults to read-only |
| Zero-setup, hosted OAuth, a human reviews before anything sends | **Composio / Rube MCP** | no client secrets on your machine, hosted auth layer; fewer granular per-action guardrails than gogcli, so better suited when a human is in the loop |
| Broadest raw API surface (every Workspace API, not just Gmail/Calendar) | **gws** | 32.6k+ stars, full Discovery-Service-driven coverage across Drive/Sheets/Gmail/Calendar/Docs; guardrails are generic (scope selection, `--dry-run`, encryption) rather than purpose-built for agent safety — pair with your own scope-limiting discipline |

## Choosing a tool: personal assistant (split by job, set 2026-11-23)

These overlap on memory and scheduled background work but do different jobs, so route by job, not by one ranking.

| Job | Pick | Why |
|---|---|---|
| Assistant the user messages from their phone (WhatsApp/Telegram/Slack/Discord), proactive nudges, device automation | **OpenClaw** | only one with messaging-channel reach today |
| Claude-Code-native life assistant: persistent memory, routes to custom skills, scheduled "Pulse" jobs | **LifeOS** | lives inside Claude Code; no messaging channels yet |
| Memory across coding sessions only | **claude-mem** → [[modes/engineering/SKILL]] | a coding-session plugin, not an assistant |

---

## Universal Pitfalls

- **Never hardcode tool slugs** — schemas change; always run RUBE_SEARCH_TOOLS first
- **Always include `memory: {}`** in RUBE_MULTI_EXECUTE_TOOL calls even when empty
- **HTTP 403** means configuration error — check connection, don't retry
- **Session IDs**: reuse within a workflow; new ID = new workflow context
- **Pagination**: always check responses for continuation tokens on large result sets
- **Toolkit names**: find exact names at composio.dev/toolkits — don't guess

---

