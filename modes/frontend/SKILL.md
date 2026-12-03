---
name: frontend
description: Frontend and design domain. Use automatically, without being asked, whenever the task touches UI, visual design, or anything rendered in a browser or on a phone screen, including small tweaks. That covers websites, landing pages, pricing/hero/settings/login/onboarding sections, dashboards, admin panels, components, forms, Flutter/mobile screens, cramped or broken mobile layouts, redesigns, design reviews and critiques, accessibility (labels, contrast, focus, keyboard), typography/color/layout/spacing passes, UI copy such as button labels, error messages and empty states, dark mode, and scroll/hover/parallax/GSAP animation. Clues include .tsx/.jsx/.vue/.css/Tailwind/.dart files and words like page, screen, looks, feels, spacing, premium, less generic. Loads design-options (live-preview picker first), taste-skill, hallmark, interfaces, impeccable, anti-slop, cinematic, flutter, designlang, MengTo web skills and component libraries. Not for backend bugs, CI, scraping, videos or generated images.
tags: [frontend, ui, web, mobile, flutter, gsap, animation, design, review, accessibility, typography, component-libraries]
triggers: ["I want the frontend", "frontend mode", "use frontend skill", "build the UI", "work on the frontend", "make the site", "design the page", "review the UI", "interface review", "impeccable mode", "use impeccable", "anti-slop", "antislop", "cinematic mode", "make it cinematic", "flutter mode", "build flutter UI", "design inspiration", "react best practices", "vercel skills"]
updated: 2026-12-03
---

# Frontend Domain

Everything that ends up on a screen lives in this folder. Every file here belongs to the frontend domain:

| File | Sub-skill | Load when |
|---|---|---|
| `SKILL.md` (this) | taste-skill, hallmark, interfaces, GSAP, templates | always |
| [anti-slop.md](anti-slop.md) + `contrast-check.py` | purpose filter, 38 rules, Delivery Gate | always (UI, copy, code comments) |
| [impeccable.md](impeccable.md) → installed skill `impeccable` (v4.9.2, `~/.claude/skills/impeccable`, full reference + scripts) | design craft commands: shape/craft, critique/audit, polish, typeset, colorize, layout, animate, adapt, clarify, distill, harden, teach/document/extract | always; lead with it when a command is named. After a design-options lock, `teach` writes DESIGN.md from the picks, `craft` builds, `critique` before done |
| [libraries.md](libraries.md) | shadcn/ui, 21st.dev, Magic UI, Tremor, HeroUI, Mobbin, Anthropic design skills | before building any new UI or component |
| [cinematic.md](cinematic.md) | GSAP scroll/cursor/parallax/page-transition modules | any web motion, "make it cinematic" |
| [flutter.md](flutter.md) | Flutter theme-driven UI with pub.dev libraries | any Dart/Flutter UI. Use it **instead of** the web-only parts (GSAP, CDN, HTML templates). Anti-slop and impeccable design laws still apply. |
| [stageshow.md](stageshow.md) | **Stageshow**: faux product UI stills and cursor-driven demos in React | hero / feature-card / bento product illustrations |
| [design-options/SKILL.md](design-options/SKILL.md) (in-house, + `assets/picker-template.html`) | **design-options**: ask what to decide → picker with live previews in the project's look, combined preview, device/mode toggles, "Copy my choices" → build from the pasted code | **always first** for any new design, redesign, screen, brand look, animation style or character |
| [design-extract.md](design-extract.md) | **designlang**: design system from a URL (tokens, Tailwind, shadcn, DESIGN.md), slop score, UI drift gate | matching a reference look; slop score; CI drift check |
| [ui-sdk.md](ui-sdk.md) | **Vercel Labs UI SDK**: headless interaction behaviors (keyboard, focus, selection, ARIA, drag-and-drop), agent-drivable | hand-building a custom interactive component with no registry equivalent |
| [mengto-skills.md](mengto-skills.md) → vendored [mengto/](mengto/) | **MengTo/Skills** (web half, 121 skills): 106 web-design effect/technique/style-system playbooks, `no-ai-design-slop`, video→super-prompt, HTML→interaction prompts, stitched full-page capture, originality audit | a named web effect cinematic.md lacks; a style-system option for a picker; rebuilding from a reference video/page; **second slop pass** before the Delivery Gate |

## Load-everything protocol (read first)

Any frontend or design task loads this stack automatically. The user does not need to ask. Read in this order, then work:

1. This file (taste-skill, hallmark, interfaces, GSAP, templates, below).
2. [anti-slop.md](anti-slop.md): the filter, 38 rules, dials, Delivery Gate. Applies to **every** UI, copy and code-comment task.
3. [impeccable.md](impeccable.md): design/critique/audit/polish commands (`craft`, `shape`, `critique`, `audit`, `polish`, `bolder`, `quieter`, `typeset`, `layout`, `animate`, ...). Apply its shared design laws; load a sub-command's behavior when the user names one.
4. [libraries.md](libraries.md) for any build task. Pick the right library for the job and **browse it yourself** (WebFetch the component/registry pages) for patterns and inspiration before writing code. The user should never have to name a library.
5. [cinematic.md](cinematic.md) when motion is involved. [flutter.md](flutter.md) when the target is Flutter.

### Skill sources (GitHub)

| Skill | GitHub | Install |
|---|---|---|
| taste-skill (+ redesign, soft, output, minimalist, brutalist, stitch variants) | https://github.com/Leonxlnx/taste-skill | `npx skills add https://github.com/Leonxlnx/taste-skill` |
| hallmark | https://github.com/nutlope/hallmark | `npx skills add nutlope/hallmark` |
| interfaces (11 skills: better-*, interface-review, variant, break, explain-interface) | https://github.com/jakubkrehel/skills | `npx skills add jakubkrehel/skills` |
| impeccable | https://github.com/pbakaus/impeccable | `npx skills add pbakaus/impeccable` |
| anti-slop | https://github.com/miqdadbadjuber/Anti-Slop | see [anti-slop.md](anti-slop.md) |
| cinematic-site-components | https://github.com/Robonuggets/cinematic-site-components | copy modules |
| GSAP | https://github.com/greensock/GSAP | CDN (see below) |
| Studio Admin (next-shadcn-admin-dashboard) | https://github.com/arhamkhnz/next-shadcn-admin-dashboard | `git clone` |
| AdminLTE | https://github.com/ColorlibHQ/AdminLTE | `git clone` |
| Claude Design (`/design`) | none (official Anthropic, built in) | n/a |
| Component libraries + inspiration | shadcn/ui, 21st.dev, Magic UI, Tremor, HeroUI, Mobbin | see [libraries.md](libraries.md) |
| Anthropic design skills | frontend-design, canvas-design, algorithmic-art, theme-factory, web-artifacts-builder (anthropics/skills) | `/plugin install example-skills@anthropic-agent-skills` |
| Vercel Agent Skills (8 coding-guideline skills) | https://github.com/vercel-labs/agent-skills | `npx skills add vercel-labs/agent-skills` |
| Vercel Labs UI SDK (headless interaction behaviors) | https://github.com/vercel-labs/ui | `npm install @ui-sdk/core @ui-sdk/react` + `npx skills add vercel-labs/ui --skill ui-sdk` |

Announce in one line: "Using frontend — taste + hallmark + interfaces + impeccable + anti-slop loaded" (add "+ cinematic", "+ flutter" or the library you picked when relevant).

Which layer leads, by task:

| Task | Lead | Then |
|---|---|---|
| Build new UI / site | [design-options](design-options/SKILL.md) picker first (the user picks), then impeccable `craft` (shape first) + taste dials + anti-slop Design Read | pick a library from [libraries.md](libraries.md), cinematic/GSAP for motion, then Pattern 4 review loop |
| Dashboard / KPIs / charts | Tremor or shadcn Charts + Blocks ([libraries.md](libraries.md)) | Studio Admin / AdminLTE templates, `better-interface` review |
| Landing page / marketing site | Magic UI + 21st.dev hero/pricing blocks for patterns | [cinematic.md](cinematic.md) motion, anti-slop copy rules, [stageshow.md](stageshow.md) for product-UI illustrations |
| Match an existing brand / site look | [design-extract.md](design-extract.md) (designlang) → DESIGN.md + tokens | impeccable `teach` with that DESIGN.md; open-design catalog for references |
| Check a built UI didn't drift from spec | designlang `verify-ui` (CI-able) | Playwright screenshots ([[modes/automation/SKILL]]) |
| Flutter / mobile app screen | [flutter.md](flutter.md) | Mobbin flow references, impeccable `adapt` |
| Need inspiration / unsure of pattern | Mobbin (real shipped screens), 21st.dev | then impeccable `shape` |
| Redesign / "make it better" | impeccable `critique` then `polish`/`bolder`/`quieter` | hallmark `redesign`, anti-slop After-mode audit |
| Review / audit existing UI | `better-interface` + anti-slop After mode + impeccable `audit` | consolidate into one ranked list, cite R-XX and file:line |
| Copy / headlines | anti-slop copywriting rules | impeccable `clarify` |
| Mobile / responsive | anti-slop layoutmobile rules | impeccable `adapt` |
| Accessibility | `better-accessibility` + anti-slop human (`contrast-check.py`) | impeccable `harden` |
| Code comments cleanup | anti-slop code rules | nothing else |
| Ship / "is it done?" | anti-slop **Delivery Gate** (mandatory PASS/FAIL report) | `interface-review` on the diff |

### Conflict resolution (the layers disagree in places)

- **Direction first**: all layers need it. Use PRODUCT.md/DESIGN.md if present, else ask once (anti-slop R-37 / impeccable `teach`). No direction and no answer: label output "draft without direction".
- **Dials**: taste-skill has DESIGN_VARIANCE / MOTION_INTENSITY / VISUAL_DENSITY (1-10); anti-slop has ENERGY / RHYTHM / MOTION (1-3). Set the taste dials, then declare the anti-slop dials as the coarse mapping (1-3 → 1, 4-7 → 2, 8-10 → 3). Anti-slop's Design Read line is the one that gets announced.
- **Em dashes**: banned by anti-slop R-02 and impeccable. Applies to agent-written text everywhere.
- **Motion**: cinematic/taste can push heavy motion; honor the declared MOTION dial, `prefers-reduced-motion`, and impeccable's ban on animating layout properties. Interfaces' ≤150ms rule wins on controls.
- **Cards / glass / gradients / dark default**: impeccable bans (side-stripe borders, gradient text, glassmorphism default, identical card grids, hero-metric) are absolute; anti-slop R-01/R-10/R-14 allow with written reasons. Take the stricter one.
- **Theme**: impeccable wants a physical-scene sentence to pick light/dark; anti-slop R-21 wants a working toggle when there's no strong reason for a fixed theme. Do both: write the scene sentence, and ship a toggle unless the scene forces one theme.
- **Review output**: one consolidated report. Severity from Interfaces (HIGH on the 13 triggers) wins ties; anti-slop tier priority (Hard=HIGH, Purpose=MEDIUM, Locks=LOW) fills the rest.
- **Impeccable scripts**: `impeccable.md` mentions `node .claude/skills/impeccable/scripts/load-context.mjs`, `pin.mjs`, `live.mjs` and `reference/*.md`. These are not in this library. If the project lacks them, load PRODUCT.md/DESIGN.md by reading the files directly and apply the shared laws from `impeccable.md`; offer `npx skills add pbakaus/impeccable` only if the user wants the full command references.

## Choosing a tool (ranked, started 2026-12-03 with the MengTo/Skills ingest)

Auto-route to **#1** and state the pick in one line. Ask the user only on a close call. The layer stack above is not a ranking: those layers all run together.

| Job | #1 | #2 | #3 |
|---|---|---|---|
| AI-slop check on a UI | **anti-slop** (always on, Delivery Gate) | **MengTo `no-ai-design-slop`** ([mengto-skills.md](mengto-skills.md)): second pass just before the Delivery Gate (added 2026-12-03) | hallmark audit |
| Pick a look for a new design | **design-options** picker (always first) | MengTo style-system skills, offered as picker options | MengTo `image-to-code` (generated look, only when the user skips picking) |
| Reference is a video / screen recording of a design | **MengTo `video-to-superprompt`** (+ `/watch` for frames) | claude-video `/watch` alone ([[modes/media/claude-video]]) | — |
| Reference is a live site: match its look | **designlang** ([design-extract.md](design-extract.md)) | MengTo `html-to-interaction-prompts` + `stitched-full-page-capture` (one effect at a time) | Mobbin ([libraries.md](libraries.md)) for patterns |
| A specific named web effect | **cinematic.md** module when it has one | MengTo `web-design/<effect>` skill | Magic UI / 21st.dev component ([libraries.md](libraries.md)); #1 in a React project that already uses a registry |
| Animation jank / memory growth on a page | **MengTo `optimize-web-animations`** | addy `/webperf` ([[modes/engineering/addy-agent-skills]]) | Chrome DevTools MCP |

## What This Skill Does

Build premium, cinematic web interfaces. On a fresh standalone page, use vanilla JS / single-file components with no build step unless it's really needed. In an existing React/Next/Vite project, follow its stack and pull components from the registries in [libraries.md](libraries.md) (shadcn-style copy-in) rather than hand-rolling primitives. Write UI that feels expensive — refined typography, smooth scroll-driven animation, magnetic cursor interactions. Default to GSAP for animation. Install taste-skill on every project to hold the quality bar, and run an **Interfaces** review before shipping to catch what taste alone misses.

Five layers, and they stack rather than compete:

| Layer | Skill | Question it answers |
|---|---|---|
| Aesthetic baseline | taste-skill | Does this feel premium? |
| Anti-slop fingerprint | hallmark | Does this look AI-generated? |
| Verified correctness | **interfaces** | Does this actually hold up? |
| Design craft + commands | **impeccable** ([impeccable.md](impeccable.md)) | Is the design shaped, critiqued and polished like a designer's? |
| Purpose filter + gate | **anti-slop** ([anti-slop.md](anti-slop.md)) | Does every technique have a reason, and is it honest, working and alive? |

## Auto-activate when

Activate on intent, in any project, without waiting for a trigger phrase:

- The user asks to build a website, landing page, UI, or any visual web interface
- The user is editing `.tsx/.jsx/.vue/.svelte/.html/.css` or Tailwind config, or `.dart` widget code (→ flutter.md)
- The user asks for animation, motion, scroll effects or "make it feel premium" (→ cinematic.md)
- The user says "make the site", "design this page", "build the frontend", or similar
- The user wants a dashboard, admin panel, or web component
- The task involves HTML/CSS/JS output intended to be viewed in a browser
- The user asks for a UI/design review, an accessibility pass, or a type/color/layout critique

Cross-routes (the home file lives in another domain):
- Brand colours, fonts and logos from an existing site → designlang ([design-extract.md](design-extract.md), lives here); `raea brand DOMAIN` ([[modes/media/raea]]) is the quick #2
- A launch/promo video or animated walkthrough of the UI → [[modes/media/SKILL]] (ranked; HyperFrames #1 for 2D)
- A 3D product or hero render to use on a page → [[modes/media/raea]]
- Charts from data → the `dataviz` skill before Tremor/shadcn Charts; diagrams → [[modes/diagrams/SKILL]]
- Testing or screenshotting the built UI in a browser → [[modes/automation/SKILL]] browser ranking (Playwright #1)
- An interactive Three.js / WebGL scene, a browser game, or an SVG spot illustration in a named style → [[modes/media/mengto-skills]] (MengTo 3D, game and illustration playbooks)
- A standalone animated opener, promo or kinetic-type piece delivered as one HTML file (plays like video, not a page section) → [[modes/media/bang-motion]]; a page animation that "looks like PowerPoint" can get the same critique-and-rebuild

---

## Quick-Start

For any new frontend project:

```bash
# 1. Install taste-skill design guidance
npx skills add https://github.com/Leonxlnx/taste-skill

# 1b. Install the Interfaces review collection (11 skills)
npx skills add jakubkrehel/skills
#     …or as a Claude Code plugin:
#     /plugin marketplace add jakubkrehel/skills
#     /plugin install interfaces@interfaces
#     NOTE: plugin route prefixes commands — /interfaces:better-interface

# 2. This drops SKILL.md in the project root.
#    The agent reads it automatically — no further action needed.

# 3. Tune the 3 dials in SKILL.md for this project:
#    DESIGN_VARIANCE: 1-10  (how creative vs. safe)
#    MOTION_INTENSITY: 1-10 (how much animation)
#    VISUAL_DENSITY: 1-10   (sparse vs. layered)

# 4. GSAP is the animation library. CDN:
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
```

For artifacts (Claude.ai shareable HTML):
```bash
# Scaffold React + shadcn/ui → single HTML file
scripts/init-artifact.sh <project-name>
# develop, then:
scripts/bundle-artifact.sh
# → outputs bundle.html (self-contained, no server needed)
# Stack: React 18 + TypeScript + Vite + Tailwind + 40+ shadcn/ui components
```

---

## Available Tools & Skills

### taste-skill — Design Quality Layer

**Install**: `npx skills add https://github.com/Leonxlnx/taste-skill`

| Skill variant | When to use |
|---|---|
| `taste-skill` | Default — premium design quality baseline |
| `redesign-skill` | Auditing and fixing existing UI |
| `soft-skill` | Luxury, soft, spa-like aesthetic |
| `output-skill` | Prevent incomplete/placeholder outputs |
| `minimalist-skill` | Notion/Linear editorial clean style |
| `brutalist-skill` | Swiss type + terminal aesthetic (BETA) |
| `stitch-skill` | Google Stitch compatible projects |

**3-Dial System** (set in SKILL.md after install):
- `DESIGN_VARIANCE` — 1 = safe/conventional, 10 = creative/experimental
- `MOTION_INTENSITY` — 1 = subtle, 10 = cinematic/heavy
- `VISUAL_DENSITY` — 1 = minimal/sparse, 10 = layered/rich

### hallmark — Anti-AI-Slop Design Gate

**Repo**: https://github.com/nutlope/hallmark | **Install**: `npx skills add nutlope/hallmark`

57 slop-test validation gates + 21 built-in themes + macrostructure selection + pre-emit self-critique, aimed specifically at breaking the generic hero-+3-cards AI-UI look. Four verbs: `default` (build), `audit` (score existing code against the gate list), `redesign` (new fingerprint, same copy/IA), `study` (extract a `design.md` "design DNA" from a screenshot/URL). Use `audit` as a pre-ship checklist alongside taste-skill's dials, or reach for Hallmark first when the brief is specifically "make this not look AI-generated."

### Claude Design (`/design`) — Native Artboard Canvas

**Official Anthropic skill, no install needed.** Invoke `/design` to draft a multi-artboard visual design published as an Artifact (Claude Design's canvas editor, research preview). Claude drafts `.dc.html` artboards on one pan/zoom canvas; where saving is enabled the account gets a live visual editor (click-to-select, properties panel, inline edit, undo/redo, Save = new version for everyone), otherwise a view-and-export (PNG/PDF) preview. Good for UI mockups/screen flows, landing pages, marketing/social graphics, and single-artboard print pieces (posters, flyers, brochures, one-pagers). Reach for this instead of hand-coding a mockup when the user would rather tweak it by hand than in code. Not to be confused with the older `canvas-design` skill (PNG/PDF "design philosophy" art, no editable canvas).

### interfaces (jakubkrehel/skills) — Design-Engineering Review Layer

**Repo**: https://github.com/jakubkrehel/skills | **Install**: `npx skills add jakubkrehel/skills` | 5.9k stars, MIT

11 skills by Jakub Krehel (interfaces.dev). Six `better-*` **domain** skills own the rules, `better-interface` orchestrates a review across all six, and four **user-invoked** verb skills own procedures. Unlike taste-skill and hallmark, findings are citable: `path/to/file:line`, a measured contrast pair, a `Block`/`Approve` verdict.

| Invoke | When |
|---|---|
| `better-interface` | "Review this screen / feature / repo" — routes all 6 domains, one ranked verdict, 15-finding cap |
| `interface-review` | **User-invoked.** Review a branch / PR / uncommitted work. Resolves scope, classifies `Introduced`/`Regression`/`Pre-existing`, hands up to `better-interface` |
| `better-ui` | Surfaces, icons, motion aesthetics — exact values below |
| `better-typography` | Type scale, line-height, wrapping, truncation, mobile input sizing |
| `better-colors` | Ramps, semantic tokens, contrast measurement, gradient interpolation space |
| `better-layout` | Grouping, alignment, disclosure cues, growth and clipping |
| `better-accessibility` | Semantics, focus, keyboard, hit areas, live regions. **Reviewed first** |
| `better-writing` | Voice, verb-first buttons, errors, empty states, placeholders |
| `variant` | **User-invoked.** 3 purposeful variants on one axis, behind a `?variant=quiet` picker in the real page |
| `break` | **User-invoked.** One component, every scenario, on a throwaway harness page that *is* the report |
| `explain-interface` | **User-invoked.** Reverse-engineer a live page or screenshot; measured/derived/inferred tiers |

**The 13 escalation triggers — `HIGH` on sight, never averaged down:**

1. Interactive control with no accessible name
2. Keyboard-reachable control with no visible focus indicator
3. Control or path reachable by pointer but not keyboard
4. Motion or autoplay ignoring `prefers-reduced-motion`
5. Content clipped/overlapped/unreachable at 320px width or 200% zoom
6. Body or control text whose **rendered** contrast pair fails
7. State or meaning carried by color alone
8. Destructive action with no confirmation, undo or distinct treatment
9. Truncated content with no way to reach the full value
10. Content reachable only past a scroll edge or behind a cue-less disclosure
11. An error that names no way to recover
12. A semantic color used against its meaning (danger hue on a safe action)
13. A state change carried by motion alone, no static cue left behind

**Prefer the cheaper fix** — take the earliest step that works: **Delete** → **Use the platform** → **Reuse a project token** → **Correct the value** → **Add**. A fix written at step 5 where step 1 was available is its own finding.

**Exact values worth memorising** (these are values, not ranges — `0.96` is not `0.95`):

| Detail | Value |
|---|---|
| Press feedback | `scale(0.96)` |
| Icon state transition | scale `0.25`→`1`, opacity `0`→`1`, blur `4px`→`0px` |
| Icon spring (motion/framer) | `{ type: "spring", duration: 0.3, bounce: 0 }` |
| Cross-fade curve | `cubic-bezier(0.2, 0, 0, 1)` — *not* `(0.4, 0, 0.2, 1)` |
| Enter stagger | ~`100ms`, infrequent staged entrances only |
| Concentric radius | outer = inner + padding |
| Image outline | `1px` `oklch(0 0 0 / 0.1)` light, `oklch(1 0 0 / 0.1)` dark |
| Icon stroke | `1.5px` beside 400 text, `2px` beside 600 |
| High-frequency interactions | instant, or ≤`150ms` on opacity/color |
| Heading line-height | ~`1.1`; body `1.5`–`1.6`; 3+ lines never below `1.4` |
| Measure | 60–75 characters |
| Mobile inputs | `16px` or iOS Safari zooms the page |
| Inter- vs intra-group gap | at least **2×** (`8px` within → `16px`+ between) |
| Control spacing | `12px` between bordered/filled, `24px` around borderless |
| Hit area | 24×24px WCAG floor; aim 44×44 touch / 40×40 desktop |

### Vercel Agent Skills — Coding Guideline Skills

**Repo**: https://github.com/vercel-labs/agent-skills | **Install**: `npx skills add vercel-labs/agent-skills` | 33.4k+ stars

Eight rule-based review skills from Vercel, distinct from the component libraries in [libraries.md](libraries.md) — these check code against numbered guidelines rather than supplying components. Fires automatically on a matching task.

| Skill | Checks |
|---|---|
| react-best-practices | 40+ React/Next.js performance rules, ordered by impact |
| web-design-guidelines | 100+ UI-code rules for accessibility/performance/UX |
| react-native-guidelines | React Native/Expo performance, layout, animation, platform patterns |
| react-view-transitions | React View Transition API, incl. Next.js integration |
| composition-patterns | Compound components and state lifting, reduces boolean prop sprawl |
| writing-guidelines | Docs/prose voice, structure, formatting |
| vercel-optimize | Audits a Vercel project for cost, performance, caching, function usage |
| deploy-to-vercel | Deploys to Vercel — prefers git-push, falls back to the CLI |

Run `react-best-practices` / `web-design-guidelines` alongside `better-interface` for a Next.js-specific pass the general Interfaces rules don't cover.

### cinematic-site-components — Animation Reference Library

**Repo**: https://github.com/Robonuggets/cinematic-site-components
**30 single-file animation modules** (MIT, GSAP). Copy-paste ready. No npm/build required.

Key modules:
- **Scroll animations**: parallax sections, reveal-on-scroll, sticky headers, scroll hijacking
- **Cursor**: magnetic buttons, trail effects, custom cursors, 3D tilt on hover
- **Text**: split-text reveals, typewriter, scramble text, word-by-word animation
- **Transitions**: page transitions, hero entrances, stagger reveals
- **3D**: perspective tilt, depth layers, card flip effects

### GSAP — Animation Engine

**Repo**: https://github.com/greensock/GSAP

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/SplitText.min.js"></script>
```

Core patterns:
```js
// Scroll-triggered animation
gsap.from(".element", {
  scrollTrigger: { trigger: ".element", start: "top 80%", scrub: true },
  y: 60, opacity: 0, duration: 1
})

// Stagger reveal
gsap.from(".card", { y: 40, opacity: 0, stagger: 0.1, duration: 0.8 })

// Magnetic button (on mousemove)
btn.addEventListener("mousemove", e => {
  const rect = btn.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3 })
})
btn.addEventListener("mouseleave", () => gsap.to(btn, { x: 0, y: 0, duration: 0.5 }))
```

### Admin Dashboard Templates

#### Studio Admin (next-shadcn-admin-dashboard) — React/Next.js

**Repo**: https://github.com/arhamkhnz/next-shadcn-admin-dashboard
**Stack**: Next.js 16 App Router + TypeScript + Tailwind v4 + shadcn/ui + Zustand + TanStack Table
**Use when**: building a React SaaS app, internal tool, or dashboard

```bash
git clone https://github.com/arhamkhnz/next-shadcn-admin-dashboard.git
cd next-shadcn-admin-dashboard && npm install && npm run dev
```

4 theme presets: Default (blue/indigo), Tangerine (orange), Neo Brutalism (burnt orange), Soft Pop (purple).
Apply: `data-theme-preset="tangerine"` on `<html>`. Dark mode: `data-theme="dark"`.

#### AdminLTE — Bootstrap/HTML (No Framework)

**Repo**: https://github.com/ColorlibHQ/AdminLTE
**Stack**: Bootstrap 5.3.8 + SCSS + ES Modules | **Version**: v4.0.0-rc7
**Use when**: server-rendered apps (Laravel, Django, Rails) or any no-React context

```bash
git clone https://github.com/ColorlibHQ/AdminLTE.git && npm install && npm run dev
```

Dark mode: `<html data-bs-theme="dark">`. SCSS override: `$primary: #your-color;` before `@import "adminlte/src/scss/adminlte";`

---

## Key Patterns

### Pattern 1 — Scroll-Driven Section Reveals

```js
gsap.registerPlugin(ScrollTrigger)
document.querySelectorAll(".section").forEach(section => {
  gsap.from(section.querySelectorAll(".reveal"), {
    scrollTrigger: { trigger: section, start: "top 75%" },
    y: 50, opacity: 0, stagger: 0.15, duration: 0.9, ease: "power3.out"
  })
})
```

### Pattern 2 — Cursor Interaction

```js
const cursor = document.createElement("div")
cursor.className = "cursor"
document.body.appendChild(cursor)
document.addEventListener("mousemove", e => {
  gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15 })
})
// Magnetic: see cinematic-site-components cursor module
```

### Pattern 3 — No Framework Default

Prefer single `.html` files with vanilla JS + GSAP over React unless:
- The user specifically requests React
- The component needs complex state management
- Target is a Claude.ai artifact (use artifacts-builder)

Single-file template:
```html
<!DOCTYPE html>
<html>
<head>
  <style>/* all CSS inline */</style>
</head>
<body>
  <!-- markup -->
  <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
  <script>/* all JS inline */</script>
</body>
</html>
```

### Pattern 4 — Pre-Ship Review Loop

Build → review → fix, in that order. Never review while editing:

```text
1. Build with taste-skill dials + cinematic modules
2. hallmark audit          → score the design fingerprint
3. better-interface        → routed review: a11y → layout → writing → type → color → UI
4. Fix, cheapest step first (Delete → Platform → Reuse → Correct → Add)
5. interface-review        → on the diff, before the PR
6. MengTo no-ai-design-slop → second slop pass (mengto-skills.md), then the anti-slop Delivery Gate
```

Two rules from Interfaces that matter here:

- **Reviews are read-only.** Ask for a review and you get findings, not edits. Say "review and fix" if you want both.
- **`interface-review` never touches the checkout.** `git fetch` only — never `gh pr checkout`, `git checkout`, `git switch` or `git stash`, because those rewrite files the user has open. Rendered verification goes in an isolated `git worktree`.

Evidence bar for any finding: `path/to/file:line` plus the current implementation. No code finding from appearance alone, no visual finding from source alone where runtime decides. A check that can't be run is `Not verified`, never a finding.

---

## Known Pitfalls

- **ScrollTrigger must be registered**: `gsap.registerPlugin(ScrollTrigger)` before use
- **Single-file GSAP**: always use CDN; don't assume npm is available
- **taste-skill dials**: defaults can be mediocre — always tune for the project vibe
- **Placeholder text**: avoid; use `output-skill` variant of taste-skill to block it
- **Generic layouts**: hero + 3 cards + footer = boring. Push the layout concept first.
- **Mobile animation**: use `ScrollTrigger.matchMedia` or `window.matchMedia` to reduce motion on mobile
- **Cinematic effects on controls**: a magnetic-cursor or scramble-text effect on a high-frequency control breaks `better-ui`'s ≤`150ms` rule — it charges its attention cost on every trigger. Cinematic modules belong on hero and section moments, `better-ui` values on controls.
- **Motion as the only feedback**: every animated state change also needs a static cue (color, icon, or label). Trigger #13.
- **`transition: all`**: always name exact properties. Tailwind's `transition-transform` covers `transform, translate, scale, rotate`.
- **Theme-toggle smear**: a theme flip fires every color/background/border/shadow transition at once. Inject `*,*::before,*::after{transition:none !important}`, force a reflow, remove on the next frame.
- **`interfaces` invocation prefix**: installed as a plugin, bare `/better-interface` does not resolve — use `/interfaces:better-interface`.
- **`break` leaves its page up on purpose**: the harness page *is* half the report, so it only gets deleted when the user says so. Expect scratch routes to linger.
- **Plugin updates need a version bump**: `claude plugin update` compares `version` in `plugin.json` and nothing else. Relevant if the user ever forks the collection.

---

