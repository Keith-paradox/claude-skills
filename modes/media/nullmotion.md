---
name: nullmotion
domain: media
description: NullMotion: local preview that plays a finished motion-graphics ad in sync with the HyperFrames drafts it grew from, and exports the breakdown as MP4.
source: https://github.com/blixvip/NullMotion
license: none (all rights reserved; study/reference only)
updated: 2026-10-11
---

# NullMotion (ad breakdown preview)

**Repo**: github.com/blixvip/NullMotion (about 950 stars). Site: nullmotion.com.

Plays a **finished ad on top** and its **rough HyperFrames drafts underneath**, kept in sync with a shared playhead. An orange outline marks the active section. **Download → Whole preview** exports one 1920-wide, 24 Mbps MP4 with the film's audio. Use it to study how an ad was built, pitch a concept as draft→final, or make a breakdown reel. It ships with 3 reference ads.

## Run

```bash
git clone https://github.com/blixvip/NullMotion.git && cd NullMotion
npm start                     # Node 22+, no install, no keys → http://127.0.0.1:4343
```

Optional scripts:

```bash
python scripts/import-motionclone.py --source /path/to/MotionClone   # needs Python 3 + FFmpeg + ffprobe
node scripts/plan-sections.mjs     # plan section boundaries
npm run showcase | npm run dev | npm run check | npm test
```

The repo has an `AGENTS.md`. Read it before an agent edits the project.

## Pairing

The drafts are HyperFrames compositions (see [hyperframes.md](hyperframes.md)). The typical loop: build drafts in HyperFrames → render the final → load both into NullMotion → export the breakdown.

## Pitfalls

- **No license.** Treat the code as all-rights-reserved: study it, don't copy it into client or commercial work. Bundled GSAP and mp4-muxer keep their own licenses. Showcase footage belongs to other creators.
- Export works only in **Chrome/Edge** (Firefox/Safari can only play), runs at **half speed** (≥ 2× film length), and the tab must stay in front.
- Generation, cloud render and Premiere endpoints return `501 NOT_CONNECTED`. Those features belong to the separate hosted Null Studio.
- Imported references need FFmpeg on PATH for audio extraction.
