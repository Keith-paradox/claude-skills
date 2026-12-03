---
name: bang-motion
domain: media
description: Bang Motion (Bang Tutorial): agent skill that builds openers, promos, product demos, kinetic typography, bumpers and six explainer styles as one autoplaying index.html (HTML + CSS + GSAP, Three.js when needed), styled from a brand brief, with optional MP4 export.
source: https://github.com/bangtutorial/bang-motion
license: MIT
updated: 2026-12-03
---

# Bang Motion (motion pieces as one index.html)

**Repo**: github.com/bangtutorial/bang-motion (Bang Tutorial, about 3.4k stars, created 2026-09-05, v1.19.0, MIT). Encodes what a motion designer insists on: one continuous piece, not slides. The look is **derived from your brand** through a required style brief, and the structure is picked from a menu of concepts, so projects don't all look alike. Every deliverable is a single `index.html`: double-click to play, autoplay + loop, `?debug=1` for a scrub bar.

The `SKILL.md` description is written in Indonesian; the body, references and README are usable as-is. Talk to it in English.

## Everything it does, and when to pick it

| Capability | Pick it when… |
|---|---|
| Openers and promos (15–40 s) | a launch, app promo, campaign spot or teaser that should stay a web file, or be exported later |
| Product / SaaS demo (20–60 s) | UI assembled and used on screen, the camera following the clicks |
| Kinetic typography (10–30 s) | a statement, event announcement or manifesto |
| Bumpers, idents, channel intros (3–10 s) | a short brand moment that loops |
| Explainers (30–120 s, 16:9 or 9:16) | six explainer styles, optional voice-over sync (`scripts/vo-pauses.html` finds pauses in the browser) |
| Video layers | your own or generated clips placed inside devices, frames and masks, locked to the timeline |
| After Effects builds | cartoon explainers built inside AE through the Higgsfield MCP bridge (credits) |
| Frame checks and MP4 export | `scripts/snap.mjs` (Node + puppeteer) and `scripts/export-frames.mjs` (+ ffmpeg); both optional |
| "This web animation looks like PowerPoint" | it triggers on that complaint too: a critique-and-rebuild of a slide-like animation |

## Install

As a Claude Code plugin (no hooks; plain skill):

```
/plugin marketplace add bangtutorial/bang-motion
/plugin install bang-motion@bang-motion
```

Update: `/plugin marketplace update bang-motion`. Or clone into `~/.claude/skills/bang-motion`. Install **one** copy: a plugin and a manual folder with the same name conflict, and the plugin wins.

Watching needs only a browser (GSAP and fonts load from a CDN). Export needs Node + puppeteer + ffmpeg.

## Pitfalls

- Deliverables load GSAP and fonts from a CDN: offline playback breaks unless you vendor them in.
- An MP4 is a screen capture of the page, so frame timing depends on the export script, not a deterministic renderer. For a final MP4, HyperFrames is #1 (see the media ranking).
- Run `raea check` on any exported MP4.
