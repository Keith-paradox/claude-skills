---
name: stageshow
domain: frontend
description: Benji Taylor's Stageshow — builds faux product UI in React (stills or short cursor-driven animated demos) for landing pages, feature cards and bento grids, with a filming + gate check.
source: https://github.com/benjitaylor/skills/tree/main/stageshow
license: MIT (kit and skill; bundled brand SVGs and app icons are third-party)
updated: 2026-11-17
---

# Stageshow (product-UI illustrations and demos)

About 3.5k stars, v1.1.1, by Benji Taylor. **Not installed.** Nothing else in the library does "a fake but convincing product screen or demo for a marketing page" this well.

## Everything it does, and when to pick it

| Capability | Notes | Pick it when… |
|---|---|---|
| 7-step workflow | medium/placement → look tokens → 3–5 beat story → copy the closest "gold" example → build → choreograph → rehearse (film + `--gate`) | any hero, feature-card or bento illustration |
| Kit | Stage/Act scripting API, Window, Phone, Keyboard, Thread/Bubble, 13 motion primitives (Roll, Swap, Count, Fly, Camera…), about 25 small parts, brand-SVG registry | animated "watch the product do X" demos with a cursor |
| About 90 examples | about 40 gold compositions, product studies (Linear, Slack, Notion, Figma, Gmail…), specimen sheets | needing a proven layout to start from |
| Teaching pairs | bad/good examples for diagnosing problems | reviewing why a demo feels off |
| Rehearse scripts | Playwright `film.mjs` (stills, contact sheets), layout/jump/class-clash checkers, Vite dev server | verifying before handover |

**Not for:** real, working UI (use the library stack in [libraries.md](libraries.md)) or an MP4 (use HyperFrames; film the Stageshow demo only if it must be a video).

## Install (when the user asks)

`npx skills add benjitaylor/skills --skill stageshow`. Filming needs `npm install`, a local Chrome and `playwright-core`.

## Pitfalls

- Brand SVGs and app icons are third-party trademarks, not MIT. Swap them for your own product's assets before shipping.
- Anti-slop and impeccable still apply to the faux UI.

