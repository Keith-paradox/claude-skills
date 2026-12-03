---
name: hyperframes
domain: media
description: HeyGen HyperFrames: write HTML, render deterministic MP4. Agent-first video framework with 21 skills, a CLI and a Claude Code plugin.
source: https://github.com/heygen-com/hyperframes
license: Apache-2.0
updated: 2026-10-11
---

# HyperFrames (HTML → video)

**Repo**: github.com/heygen-com/hyperframes (HeyGen, about 60k stars, Apache-2.0). "Write HTML. Render video. Built for agents."

A composition is a plain `index.html`. Elements carry `data-*` timing attributes, and animation runs through adapters: **GSAP, CSS, Lottie, Three.js, Anime.js, WAAPI** or custom. The renderer seeks every frame in headless Chrome and encodes with FFmpeg, so the same input always gives the same MP4. There is no build step: open `index.html` in a browser to preview.

## Install

```bash
# Claude Code plugin (install globally, user scope)
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
# then in chat:  /hyperframes:hyperframes

# Or as standalone skills
npx skills add heygen-com/hyperframes           # interactive pick
npx skills add heygen-com/hyperframes --all     # all 21 skills
npx hyperframes skills update                   # freshest copy (skills.sh lags main by hours)
```

Requirements: **Node 22+** and **FFmpeg**.

## Workflow

```bash
npx hyperframes init my-video     # scaffold
cd my-video
npx hyperframes preview           # live preview in browser
npx hyperframes add data-chart    # pull a catalog block/component
npx hyperframes render            # → MP4 (non-interactive by default)
```

Skill router: `/hyperframes` picks a creation workflow and loads domain skills as needed.

| Workflow skill | For |
|---|---|
| `/product-launch-video` | product launch / feature announcement |
| `/motion-graphics` | kinetic type, ad-style motion |
| `/slideshow` | animated slide/photo sequence |
| `/hyperframes-core`, `/hyperframes-animation` | domain skills loaded under the hood |

Optional cloud rendering: AWS Lambda, or HeyGen's `cloud render` (sends assets to HeyGen; check before using client material).

## Key patterns

- Storyboard first: list scenes with duration and on-screen text, then build one scene per section of `index.html`.
- Use GSAP timelines with explicit durations. The renderer seeks time, so anything driven by `setTimeout`/real time won't render deterministically.
- Apply frontend design rules to frames: one type system, a real palette, no AI-gradient defaults (anti-slop).
- Use `frame.md` design templates and the block catalog before hand-building charts or lower-thirds.

## Pitfalls

- A full clone pulls about 240 MB of Git LFS test videos. For source only: `GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/heygen-com/hyperframes.git`.
- `npx skills add` without `--skill` in a non-interactive run installs all 21 skills.
- Studio UI is "available, evolving". Prefer the CLI for repeatable renders.
- The Remotion comparison in the README is HeyGen's own claim.
- Fonts must be loaded before the first frame seeks, or the first frames render in fallback fonts. Preload webfonts.
