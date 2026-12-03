---
name: motionmaxxing
domain: media
description: motionmaxxing (Tejash Makwana): agent skill that directs and builds motion-graphics films (launch videos, promos, feature reveals, brand stings, kinetic type, social ads) to look designer-made, with a 10-step protocol, 12 measured eases and scripted quality gates G0–G5 ("mog check").
source: https://github.com/Tejashmakwana/motionmaxxing
license: Apache-2.0
updated: 2026-12-03
---

# motionmaxxing (art direction + quality gates for motion)

**Repo**: github.com/Tejashmakwana/motionmaxxing (Tejash Makwana, about 2.0k stars, created 2026-10-06, Apache-2.0, **early release**: one push so far). Turns "AI slop" motion (corner labels, a counter, a left headline beside a card, fades everywhere) into a film with one idea only this brand could own, a built world (ground, light, depth, texture), one hero per frame, and measured timing. Ships its own runtime (Chrome + ffmpeg), scripts and taste references.

## Everything it does, and when to pick it

| Capability | Script / step | Pick it when… |
|---|---|---|
| Brand-specific idea | steps 1–3: `brand.mjs`, `fetch_logo.mjs`, "one true thing", three kinds of idea | the brief is a launch or promo and the risk is a generic-looking result |
| Storyboard before building | step 4: `STORYBOARD.md` | you want to approve the idea and beats before any build time |
| Build, hardest beat first | step 6: its runtime, stills, `selfTest` | a full film, not a single loop |
| Measured motion | 12 measured eases, timing numbers | timing feels floaty or uniform |
| Quality gates (mog check) | step 7: `look.py`, `lint.mjs` (G0 renders, G2 no flat frames, G3 short end card, G5 no page chrome; G1/G4 by eye) | **any** motion piece that "looks AI": run the gates and fix in their fixed order |
| Voice, SFX, music, mix | steps 5 + 8: `voice.py`, `sync.mjs`, `mix.py` | needs `ELEVENLABS_API_KEY` (paid); skip for silent films |
| Delivery | step 9: `final.mp4`, `index.html`, `NOTE.md` with the gate numbers | handing over with evidence |

It pairs with HyperFrames: use its idea, storyboard and gates to direct a HyperFrames build, or let it build end to end with its own runtime.

## Install

Needs **Node 22+**, **Python 3**, **ffmpeg**, **Google Chrome**. Optional: `ELEVENLABS_API_KEY` (voice/SFX/music, paid), the Codex CLI for generated surface plates.

```bash
git clone https://github.com/Tejashmakwana/motionmaxxing ~/.claude/skills/motionmaxxing
bash ~/.claude/skills/motionmaxxing/install.sh      # only checks requirements; installs nothing system-wide
bash ~/.claude/skills/motionmaxxing/scripts/providers.sh   # JSON report: chrome, ffmpeg, key, codex, disk
```

Update: `git -C ~/.claude/skills/motionmaxxing pull`. No hooks, no telemetry.

## Pitfalls

- Early release with a single commit: pin the commit per project and expect changes.
- ElevenLabs steps spend money: ask before running them.
- G1 and G4 have no script; the agent must say it checked them by eye.
- `raea check` still runs on the final MP4: the gates judge design, raea judges the file.
