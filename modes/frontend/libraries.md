---
name: frontend-libraries
domain: frontend
description: Component libraries and design-reference sources to browse for patterns and inspiration before building any UI. Covers shadcn/ui, 21st.dev, Magic UI, Tremor, HeroUI, Mobbin, ReUI, shadcn Studio, Vercel Labs UI SDK, and Anthropic's design skills.
updated: 2026-11-30
---

# Frontend Libraries & Inspiration

Part of the frontend domain. The user doesn't name libraries. Pick one yourself, **browse it** (WebFetch the docs/component pages, or use its MCP if installed), then build. Use these sources for inspiration and patterns. Every result still has to pass taste, impeccable and the anti-slop Delivery Gate. Never ship a library default unchanged: re-theme it to the project's tokens.

## Pick by job

| Job | First choice | Also look at |
|---|---|---|
| Base primitives (button, dialog, form, table) in React | **shadcn/ui** | HeroUI, Origin UI / Coss UI, shadcn Studio, ReUI |
| Extra shadcn-registry blocks/templates beyond shadcn/ui (ranked 2026-11-23) | **#1 Magic UI** | #2 21st.dev · #3 shadcn Studio (also its theme generator) · #4 ReUI |
| Landing page, hero, pricing, testimonials, "wow" sections | **Magic UI** (animated) | 21st.dev community blocks, React Bits |
| Interactive/animated effects Magic UI doesn't cover (text, backgrounds, hover) | **React Bits** | Magic UI |
| Dashboards, KPI tiles, charts, filters | **Tremor** | shadcn Charts + Blocks |
| Accessible app UI with strong a11y and React Aria behaviour | **HeroUI** (v3, Tailwind v4) | shadcn/ui |
| React Native / mobile web components | **HeroUI Native** | for Flutter use [flutter.md](flutter.md) |
| "What does good look like?" for a flow (onboarding, checkout, paywall, empty state) | **Mobbin** (real shipped screens) | 21st.dev `get_inspiration` |
| Faux product screen / animated UI demo for a landing page or bento card | **Stageshow** ([stageshow.md](stageshow.md)) | Magic UI mockups |
| Match an existing site's look (tokens, Tailwind, shadcn theme, DESIGN.md) | **designlang** ([design-extract.md](design-extract.md)) | open-design DESIGN.md catalog, `raea brand` |
| Brand design-system references to browse (Stripe, Linear, Vercel…) | **open-design `DESIGN.md` catalog** (read-only) | Mobbin |
| **Any mascot or character request** (website, app, assistant, brand) | **Wobnimo** (3D, states, custom from one sentence) | Avatar Lab (2D SVG) · in a video: HyperFrames ranking in [[modes/media/SKILL]] |
| Non-React page / single HTML file | Borrow layout and interaction ideas only; rebuild in vanilla + GSAP ([cinematic.md](cinematic.md)) | |
| Hand-building a custom interactive component, no registry equivalent fits | **Vercel Labs UI SDK** ([ui-sdk.md](ui-sdk.md), headless behaviors: keyboard, focus, ARIA, drag-and-drop) | — |

Before adding a library, check the project's stack. Tailwind v4 is needed for Tremor Raw and HeroUI v3. shadcn-style components need a `components.json`. Don't mix two primitive libraries in one app.

## shadcn/ui — https://ui.shadcn.com

Open-code components: the CLI copies source into your repo, so you own and edit it. It also hosts **Blocks** (/blocks) and **Charts** (/charts). Its registry format is the base that Magic UI, 21st.dev and many others build on.

```bash
npx shadcn@latest init                 # creates components.json
npx shadcn@latest add button dialog card
npx shadcn@latest add @magicui/globe   # namespaced third-party registry item
npx shadcn@latest mcp init --client claude   # MCP server, project-scoped (.mcp.json)
```

Private registries go under `"registries"` in `components.json`. Put tokens in `.env.local` as `${REGISTRY_TOKEN}`. Never hard-code them in `components.json`.

## 21st.dev — https://21st.dev

Community registry of React/Tailwind/shadcn-compatible components, templates, themes, shaders and gradients from many authors. Each component page has a **Copy prompt** button (paste into Claude) and a shadcn CLI install command.

- MCP: `npx @21st-dev/cli@latest init --client claude` prints config. `--write` writes it. Endpoint is `https://21st.dev/api/mcp`. Tools: `search`, `get_component`, `get_inspiration`, `search_logo`, `generate`.
- Needs an API key from https://21st.dev/mcp. Keep it in an env var or user-level config, never in a committed `.mcp.json`.
- Free tier: 2 component copies/day. Membership: unlimited. "21st AI" generation is a paid add-on.
- Quality varies by author. Treat components as drafts and audit them with `better-interface`.

## Magic UI — https://magicui.design

150+ free open-source animated components (React, TS, Tailwind, Motion) by dillion. A shadcn companion. Best for marquee, particles, globe, animated beams, shimmer buttons, number tickers and bento grids.

```bash
npx shadcn@latest add @magicui/<component>   # e.g. @magicui/globe
npx @magicuidesign/cli@latest install claude # MCP (docs show the cursor variant; confirm the Claude tab first)
```

Pro (pro.magicui.design) is paid: 50+ landing blocks and templates. Respect the MOTION dial: Magic UI makes over-animating easy.

## React Bits — https://reactbits.dev (repo: github.com/DavidHDev/react-bits)

The largest animated-component library catalogued here (49.6k+ stars). Installs via the shadcn CLI:

```bash
npx shadcn@latest add https://reactbits.dev/r/<component-name>
```

MIT + Commons Clause license — check the Commons Clause terms before reselling a product built primarily from these components. Check Magic UI first for an existing component; browse React Bits for a specific text/background/hover effect Magic UI doesn't have.

## Origin UI / Coss UI — https://coss.com/ui (repo: github.com/origin-space/originui)

Shadcn-compatible base-primitive library now maintained as Cal.com's own open-source design system (org: cosscom), 10.7k+ stars. Install individual components via the shadcn CLI the same way as shadcn/ui itself. License is mixed MIT/AGPL-3.0 by directory — check per component before use, especially before modifying and redistributing an AGPL-licensed one.

## ReUI — https://reui.io (repo: github.com/keenthemes/reui)

1,000+ free, open-code shadcn-CLI-installable React/TS/Tailwind/Motion component patterns from KeenThemes (maker of the long-running Metronic admin template), 3.8k+ stars. Namespaced registry install, same mechanism as Magic UI:

```bash
npx shadcn@latest add @reui/c-button-10      # composed example (c- prefix)
npx shadcn@latest add @reui/data-grid        # in-house component, no prefix
```

A commercially-maintained alternative to Magic UI/HeroUI when a bigger general-purpose catalog is wanted. Re-theme before shipping, same as every other library here.

## shadcn Studio — github.com/shadcnstudio/shadcn-studio

A fourth shadcn-registry option from ThemeSelection (CleVision Technologies), maker of long-running Bootstrap/Vue/React/Next.js admin templates. Open-source component/block/template collection, copy-paste install like shadcn/ui itself, plus its own theme generator and AI tooling. MIT, 2.0k+ stars.

Ranked #3 for shadcn-registry blocks (after Magic UI and 21st.dev, ahead of ReUI), the user's call 2026-11-23. Reach for it when the top two lack a block, or for its theme generator.

## Tremor — https://tremor.so

35+ open-source chart/dashboard components (React, Tailwind, Radix UI, Recharts): area/bar/donut charts, spark charts, bar lists, trackers, date-range pickers, filters. **Tremor Raw** is copy-paste and needs React 18.2+ and Tailwind v4. The legacy npm package is `@tremor/react`. 300+ premium blocks are paid. Tremor has joined Vercel. Install guides: tremor.so/docs (Next.js and Vite).

## HeroUI — https://heroui.com

Accessible React components on **React Aria + Tailwind CSS v4**, currently v3 (3.2.x), plus **HeroUI Native** for React Native. Agent-ready: MCP servers (React and Native), Agent Skills, and `https://heroui.com/llms.txt`.

- Quick start: https://heroui.com/en/docs/react/getting-started/quick-start
- CLI: https://heroui.com/en/docs/react/getting-started/cli
- MCP: https://heroui.com/en/docs/react/getting-started/mcp-server
- Agent skills: https://heroui.com/en/docs/react/getting-started/agent-skills
- MCP for Claude Code: `claude mcp add heroui-react -- npx -y @heroui/react-mcp@latest`

Read `llms.txt` before writing HeroUI code. Its v3 API differs from NextUI-era examples in training data.

## Mobbin — https://mobbin.com

A reference library of about 621k real app/web screens and flows (onboarding, checkout, paywalls, settings, empty states, website heroes/pricing/footers), searchable by pattern, app and industry. **Use it for inspiration only.** Study the pattern, then design your own. Never clone a shipped product's UI.

- Free account: limited browsing at mobbin.com/explore (mostly login-gated, so WebFetch sees little).
- Pro/Team/Enterprise: MCP at `api.mobbin.com/mcp` returns screen images. Docs at docs.mobbin.com. Team plans also get a REST API.

## open-design DESIGN.md catalog — github.com/nexu-io/open-design (reference only)

nexu-io's OpenDesign (about 108k stars, Apache-2.0) ships 151 brand `DESIGN.md` design systems (Stripe, Linear, Vercel and more) in its repo. **Browse them read-only on GitHub** as references for impeccable's DESIGN.md or a taste direction. **Don't install the OpenDesign app**: it's a competing commercial workspace with opt-out content telemetry (PostHog/Langfuse) and always-on error telemetry, and it drives your `claude` CLI on your quota. It overlaps Claude Design (`/design`), HyperFrames and the pptx skill, which rank higher.

## Wobnimo — github.com/Pouryaak/wobnimo

Tiny WebGL2 engine (about 25 KB gzipped, MIT) for 20 animated 3D mascots with 10 agent states (idle, thinking, listening, speaking, working, error…). Ships as a React component, a `<wobnimo-mascot>` web component, `mount()` or CDN, and hooks into the AI SDK's `useChat` status. `npx wobnimo skill` installs a mascot-designer agent skill; `npx wobnimo check|preview` validate geometry and render PNGs. Individual author, 79 stars, pre-1.0: fine for prototypes, so pin an exact version (and an SRI hash for the CDN build) before production.

**Default for every mascot request (2026-11-17).** Verified working in a design-options picker: `<script type="module" src="https://cdn.jsdelivr.net/npm/wobnimo@0.2.0/dist/wobnimo.js" integrity="sha256-hUQ+C9Vk6ehCis7TFTRtgMME1ke4hZvblbUgOitXUu8=" crossorigin="anonymous">` then `<wobnimo-mascot character="volt" state="working">`. Characters: volt, pip, mochi, boo, inky, miso, tad, pebble, rex, microduck, drift, cacti, latte, bumble, swirl, ember, cap, berry, bao, hop. States: idle, thinking, listening, speaking, sleeping, working, error, surprised, celebrating, sad. Recolour with `palette="material:#hex"` (material names differ per character). Custom character: `npx wobnimo skill` (installs its mascot-designer skill into the project), describe it in one sentence, then `npx wobnimo check` / `preview`. Each mascot is one WebGL context: keep it to about 10 on a page.

## Vercel Labs UI SDK — https://github.com/vercel-labs/ui

Not a styled component registry like everything else on this page — a headless library of 50+ unstyled interaction **behaviors** (keyboard nav, focus, selection, dismissal, popups, drag-and-drop, ARIA) in `@ui-sdk/core`, with React/Vue/Svelte/Solid/Web Component adapters. Apache-2.0, 8.0k+ stars, public beta Nov 2026. Reach for it only when hand-building a custom interactive component that no registry above already covers — full detail in [ui-sdk.md](ui-sdk.md).

```bash
npm install @ui-sdk/core @ui-sdk/react
npx skills add vercel-labs/ui --skill ui-sdk   # agent skill with bundled docs
```

## Anthropic design skills (anthropics/skills)

`/plugin marketplace add anthropics/skills` → `/plugin install example-skills@anthropic-agent-skills`

| Skill | Use for |
|---|---|
| frontend-design | Distinctive, production-grade frontend that avoids the generic AI look |
| theme-factory | Applying a coherent theme (palette and fonts) to artifacts, slides and pages |
| canvas-design | Static visual art and posters as PNG/PDF |
| algorithmic-art | Generative art with p5.js (seeded randomness, flow fields) |
| web-artifacts-builder | Multi-component claude.ai HTML artifacts (React + Tailwind + shadcn, bundled to one file) |

## Pitfalls

- Pasting a library demo unchanged produces the AI-default look that anti-slop R-01 bans. Re-theme spacing, radius, type and color.
- Mixing shadcn + HeroUI + Tremor primitives in one app gives three focus rings and three button styles. Pick one primitive layer.
- Tailwind v3 projects break with Tremor Raw / HeroUI v3. Check `package.json` first.
- Registry and MCP API keys (21st.dev, private shadcn registries, Mobbin) belong in env vars, never in committed config.
- NullMotion and other "no license" repos are study-only. Don't copy their code into client work.

