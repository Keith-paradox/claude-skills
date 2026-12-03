---
name: claude-animation-skills
domain: media
description: claude-animation-skills (Artem Novitckii): 11 slash-command skills that render ready-made reel animations locally (map route, line graph, exploded view, stick-figure and 3D cartoon explainers, low-poly, voxel build, flat-vector space, line-art styles).
source: https://github.com/artemnovitckii/claude-animation-skills
license: MIT
updated: 2026-12-03
---

# claude-animation-skills (ready-made reel styles)

**Repo**: github.com/artemnovitckii/claude-animation-skills (Artem Novitckii, about 1.8k stars, created 2026-11-01, MIT). You type `/map-route home to the gym, 2.8 km`; Claude writes a spec, renders the animation on your machine (three.js, Playwright, GSAP, ffmpeg; HyperFrames is warmed up by its setup) and hands back an MP4. No footage needed. Live examples: novitckii.com/resources/animation-skills and /animation-styles.

## Everything it does, and when to pick it

| Capability | Skill | Pick it when… |
|---|---|---|
| Animated route on a 3D map | `/map-route` | "from A to B", a commute, a journey: route draws itself, camera follows, pin drop, ETA countdown, destination card |
| Line graph that draws itself | `/graph` | one growth number for a reel ("0 to 100K followers in 9 months"), black on white or white on black |
| 3D exploded view with labels | `/breakdown` | a product coming apart layer by layer, each part with a leader line and label |
| Stick-figure explainer reel | `/stick-figure` | a bright cartoon explainer with whip transitions, 1–2 word captions, music and SFX made in code (needs the voice models) |
| 3D cartoon "what if" explainer | `/zach-d-films` (same engine as `/zach-3d-films`) | cartoon people and props in three.js, slow-motion impacts, captions timed to a voiceover (needs the voice models) |
| PS1-era low-poly 3D | `/low-poly` | chunky pixels, wobbly vertices, dithering, small yellow captions |
| Voxel build | `/minecraft` | something building itself block by block (textures drawn in code) |
| Flat-vector space | `/kurzgesagt` | glowing planets, stars, label tags, scale comparisons |
| Black-and-white line art | `/minimalistic-graphics`, `/dan-koe` | one quiet line of text over hairline motion (steps, a branching tree) |

The style names copy well-known creators' looks. Fine for internal and social drafts; for client or brand work, ask before publishing something that reads as an imitation of a named channel.

## Install

Needs **ffmpeg**, **Node 18+**, **Python 3.9+**. The README supports macOS and Linux; on Windows use WSL (not tested on Windows yet).

```bash
git clone https://github.com/artemnovitckii/claude-animation-skills.git ~/claude-animation-skills
cd ~/claude-animation-skills && ./install.sh          # links each skill into ~/.claude/skills, installs three.js + Playwright into kit/node_modules
./install.sh --voice                                  # only for /stick-figure and /zach-d-films: ~1 GB of local voice + word-timing models, no API key
```

Update: `git pull && ./install.sh`. A Claude Code plugin also exists (`/plugin marketplace add artemnovitckii/claude-animation-skills`, then `/plugin install animation-skills@claude-animation-skills`; skills become `/animation-skills:graph`), but the git route is the one the author tested end to end. `install.sh` (17 lines) only links folders and runs the kit setup: no hooks, no telemetry.

## Pitfalls

- Each skill has one fixed look. Anything off-style is a custom build: go to HyperFrames ([hyperframes.md](hyperframes.md)).
- The two voice skills fail without `--voice`. The models download once (~1 GB).
- Run `raea check out.mp4` on every render before handing it over, like any other video.
