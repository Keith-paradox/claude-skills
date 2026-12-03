---
name: media
description: Video, motion-graphics, 3D, animation and audio domain. Use automatically, without being asked, whenever the task involves making or editing a video, motion-graphics ad, product-launch or explainer video, animated slideshow, 3D scene or product render, playable demo/game, AI-generated footage, images or voice, animated characters/avatars, checking an MP4 before delivery, turning audio/video into text (transcription, subtitles, SRT), interactive Three.js scenes, browser games, or SVG illustrations in a named style. Ranks HyperFrames, raea, Higgsfield, motionmaxxing, Bang Motion, claude-animation-skills, Avatar Lab, NullMotion, MengTo 3D/game/illustration/video skills, transcription and image/voice generation per job and routes to the best one.
tags: [media, video, motion-graphics, 3d, games, animation, avatar, audio, transcription, hyperframes, raea, higgsfield]
triggers: ["media mode", "video mode", "make a video", "render video", "motion graphics", "product launch video", "hyperframes", "raea", "3d render", "make a game", "higgsfield", "animate an avatar", "transcribe", "speech to text", "make subtitles", "generate srt", "map route animation", "animated graph", "exploded view", "make it look less AI", "opener", "kinetic typography"]
updated: 2026-12-03
---

# Media Domain

## Role

You make and process time-based media: video as HTML (HyperFrames) or React on the GPU (raea), AI-generated footage, images and voice (Higgsfield, Gemini/HF), 3D scenes and playable demos, animated characters, ad breakdowns, offline transcription and live voice agents. Pick the tool from **Choosing a tool**, read its file, then act. Each sub-file stands on its own.

| File | Sub-skill | Load when |
|---|---|---|
| [hyperframes.md](hyperframes.md) | **HyperFrames** (HeyGen): HTML + GSAP/CSS/Lottie/Three.js → deterministic MP4. Plugin skills: `/hyperframes:*` | default for 2D video: launch, explainer, slideshow, captions, music video, social clip |
| [raea.md](raea.md) | **raea**: React/TSX rendered on the local GPU (Bevy). 3D, games, apps, footage cut by its words, beat maps, `raea check` | 3D, games/interactive, long/4K renders, Remotion ports, QA on any MP4 |
| Higgsfield MCP (`mcp__claude_ai_Higgsfield__*`, connected) | **Higgsfield**: AI image/video/audio/3D generation, avatars/influencers, ads studio, upscale, reframe, dubbing, background removal | real-looking footage or people, ad creatives, upscaling. **Spends credits**: quote first |
| [claude-video.md](claude-video.md) | **claude-video** (`/watch`): Claude watches a video, with timestamped frames + transcript, or a Gemini answer | analysing a video as input: demos, tutorials, ads, bug recordings |
| [nullmotion.md](nullmotion.md) | **NullMotion**: plays a finished ad over its HyperFrames drafts, exports the breakdown MP4 | studying how an ad was built, pitching a concept, draft→final progression |
| [avatar-lab.md](avatar-lab.md) | **Bible Strong Avatar Lab**: procedural 2D SVG avatars with expressions and timelines | stylised 2D characters/mascots that blink and emote |
| [transcription.md](transcription.md) + `transcribe.py` | Offline sherpa-onnx/whisper speech-to-text → SRT + TXT | transcribe, subtitles, "what does this audio say" |
| [voice-agent.md](voice-agent.md) | **Hugging Face speech-to-speech**: real-time duplex voice agent (VAD→STT→LLM→TTS) | a live voice assistant, not captioning a file |
| [image-gen.md](image-gen.md) + `gen_image.py`, `hf.py` | **Gemini + Hugging Face APIs** (keys in `.env`): images, TTS, ASR, chat, captions, embeddings | generated pictures, voice, transcripts, model inference |
| [mengto-skills.md](mengto-skills.md) → vendored [mengto/](mengto/) | **MengTo/Skills** (media half, 109 skills): Three.js scene/material/water/sky playbooks, browser-game and combat-VFX skills, 14 SVG illustration styles, HTML explainer/reel methods, digital twin, stock images, long-to-short and release | live Three.js in a page, a real browser-game codebase, a vector illustration style, stock photos, digital-twin or short-form methods |
| [motionmaxxing.md](motionmaxxing.md) | **motionmaxxing**: art direction for motion (brand-only idea, storyboard, 12 measured eases) + scripted quality gates G0–G5 | a promo/launch that must look designer-made; a "make it look less AI" pass on any motion piece |
| [bang-motion.md](bang-motion.md) | **Bang Motion**: openers, promos, SaaS demos, kinetic type, bumpers, 6 explainer styles as one autoplaying `index.html` (GSAP) | a motion piece that should stay a web file, or a brand-brief-driven promo |
| [claude-animation-skills.md](claude-animation-skills.md) | **claude-animation-skills**: 11 ready-made reel styles (`/map-route`, `/graph`, `/breakdown`, `/stick-figure`, `/zach-d-films`, `/low-poly`, `/minecraft`, `/kurzgesagt`, line-art) | a short reel in one of those exact styles |

## Choosing a tool (ranked)

Auto-route to **#1** and state the pick in one line ("Using raea — 3D product turntable"). Ask the user with a pop-up (recommended option first) only for a close call, or when the pick spends Higgsfield credits.

| Job | #1 | #2 | #3 |
|---|---|---|---|
| 2D motion graphics, launch/explainer video, social clip | **HyperFrames**: mature, plugin workflows, Apache-2.0 | **raea**: faster GPU render, React code | Higgsfield, for AI b-roll inserts only |
| Brand promo, launch film, opener or kinetic-type piece that must look designer-made | **HyperFrames** (renderer + plugin workflows) | **motionmaxxing**: brand-only idea, storyboard, G0–G5 gates (early release) | **Bang Motion**: one `index.html`, brand-brief styling, v1.19 |
| "Make it look less AI": art-direction pass on any motion piece | **motionmaxxing** idea + mog check (G0–G5) | anti-slop + impeccable applied to frames ([[modes/frontend/SKILL]]) | `raea check` (file QA, not design) |
| Short reel in a ready-made style: map route, line graph, exploded view, stick-figure or 3D cartoon explainer, low-poly, voxel build, flat-vector space, line art | **claude-animation-skills** (the matching `/skill`; nothing else has these ready-made) | HyperFrames custom build | raea (3D styles) |
| Long, 4K or many-variant renders | **raea**: GPU, about 20–65 ms a frame | HyperFrames (headless Chrome, slow at 4K) | — |
| 3D scene, product turntable, system/architecture flythrough | **raea**: real Bevy 3D, PBR, shadows, physics, glTF | Higgsfield `generate_3d` / 3D scene builder (generated, less control) | HyperFrames Three.js adapter (small 3D accents) |
| Interactive Three.js / WebGL scene in a page or app (live, not a video) | **MengTo `3d/*`** ([mengto-skills.md](mengto-skills.md)): sky, water, light, materials, camera lenses, virtual tour | raea (React/Bevy; render or export, not three.js) | — |
| Real-looking footage, people, spokesperson, ad creative | **Higgsfield** (credits) | Avatar Lab (stylised 2D only) | raea `gen video` (needs a provider key) |
| Digital twin of a real person (own face + cloned voice saying new lines) | **MengTo `create-ai-avatar` / `digital-twin`** (HeyGen + ElevenLabs, paid: quote, ask first) | Higgsfield AI influencer + voices (credits) | — |
| Recut existing footage, captions, talking head | **HyperFrames** `talking-head-recut` / `embedded-captions` | **raea** `cut` (cuts by spoken lines) | — |
| Long video → 60 s 9:16 short | **HyperFrames** `talking-head-recut` (vertical) | MengTo `long-video-to-short` / `room-short-9x16` method (HeyGen twin and RunPod parts are paid) | raea `cut` |
| Rebuild a launch film or URL video as editable scenes | **HyperFrames** `reverse-any-video` | MengTo `url-to-motion-design` | — |
| Polished browser screen-recording video (cursor, zoom-follow) | **MengTo `browser-video-recording`** framing rules + Playwright `recordVideo` | HyperFrames rebuild of the flow | — |
| Cut to music | **HyperFrames** `music-to-video`, timed from **`raea song`**'s beat map | raea end to end | — |
| Playable demo, game, interactive onboarding | **raea** `play` / `export-game` | MengTo `game-development/*` (Three.js) | — |
| Full Three.js browser-game codebase (levels, enemies, combat, HUD, QA, shipping) | **MengTo `game-development/*` + `game-combat/*`** (start at its README) | raea `play` (demo-sized) | — |
| Slideshow / deck as video | **HyperFrames** `slideshow` | raea | — |
| Create a mascot / character (any time the user says "mascot") | **Wobnimo** ([[modes/frontend/libraries]]): 3D, animated, reacts to states (idle/thinking/working/celebrating…), 20 ready characters or a custom one designed from one sentence with its agent skill | **Avatar Lab** (2D SVG, expressions + timelines) | Higgsfield AI influencer (realistic, credits) · raea 3D characters (rendered scenes) |
| Mascot inside a video | **HyperFrames** + Avatar Lab rig (SVG, seek-safe, deterministic render) | HyperFrames + Wobnimo `snapshot()` stills per pose (Wobnimo's live animation is clock-driven; check it seeks before relying on it in a render) | raea (3D character in a 3D scene) |
| Still images: concept, illustration, photo-style | **image-gen** (Gemini/HF keys, cheap) | Higgsfield `generate_image` (credits, higher-end) | Composio All Images AI ([[modes/documents/SKILL]]) or raea `gen image` |
| Vector / SVG spot illustration in a named style (flat, halftone, one-line, isometric, emblem…) | **MengTo `illustration/*`** (hand-written SVG, palette + render/lint loop) | image-gen (raster) | canvas-design |
| Stock photos for mockups, backgrounds, headshots | **MengTo `unsplash-asset-images`** (free, real URLs) | MengTo `aura-asset-images` | image-gen |
| Designed poster / art piece (composition matters more than photo realism) | **canvas-design** (Anthropic skill, renders PNG/PDF) | Higgsfield marketing studio (credits) | image-gen |
| Templated social cards / OG images at scale (same layout, many variants) | **BannerBear** ([[modes/marketing/SKILL]]) | raea / HyperFrames still render (`--frame N` / `snapshot`) | — |
| Product shots, ad creatives, upscale or extend an image | **Higgsfield** (credits) | image-gen | — |
| Voiceover / TTS | **HyperFrames** `tts` / `media-use` | image-gen Gemini TTS, or **Piper** (local, free, offline — [transcription.md](transcription.md)) | MengTo `elevenlabs-tts` (paid key; pick when a cloned voice is needed), then Higgsfield voices (credits) |
| Transcription / subtitles | **transcription.md** (offline, free) | HyperFrames `transcribe` | hf.py ASR (API) |
| Upscale, reframe, remove background, dub | **Higgsfield** (credits) | HyperFrames `remove-background` (background only) | — |
| Understand / analyse a video (input, not making one) | **claude-video `/watch`** (`WATCH_ENGINE=local` for private footage) | `watch.py` (frames + transcript, or `--ask` Gemini on a file or YouTube URL; also the `watch-video` cloud skill) | Higgsfield `video_analysis` (credits) |
| Brand kit for a video (colours, fonts, logos from a site) | **designlang** ([[modes/frontend/design-extract]]), much deeper | `raea brand DOMAIN` (quick, built into raea projects) | — |
| QA before delivery (any MP4, any tool) | **`raea check video.mp4`**: always run it | `npx hyperframes check` for HF projects | — |

## Auto-activate when

- Any video, reel, ad, explainer, launch video or animated slideshow → rank above (default hyperframes.md)
- Anything 3D, a game, or "make it playable" → raea.md; live Three.js in a page, or a full browser-game codebase → mengto-skills.md
- An SVG illustration style, stock photos, a digital twin, or a long video cut into a short → mengto-skills.md (ranked above)
- Realistic generated footage, people, avatars as spokespeople, ad creatives, upscaling → Higgsfield
- The user shares an `.mp4/.mov/.mp3/.wav/.m4a` and wants text or subtitles → transcription.md
- A character or avatar that blinks, emotes or animates → avatar-lab.md
- How a motion ad was built, or a draft-vs-final reel → nullmotion.md
- A live voice assistant that listens and replies in real time → voice-agent.md
- A map route, animated graph, exploded view or one of the named reel styles → claude-animation-skills.md
- "It looks like slides / looks AI" about a motion piece, or a promo that must look designer-made → motionmaxxing.md (Bang Motion when the deliverable is an HTML file)

## Quick-Start

1. Prerequisites: `node -v` (22+ for HyperFrames, NullMotion and Avatar Lab), `ffmpeg -version` (on PATH via winget), raea at `~/.raea/bin/raea.exe` (not on PATH).
2. 2D video: `/hyperframes:hyperframes`. 3D or a game: read `raea.md`, then raea's installed `SKILL.md`.
3. Finish every video with `raea check out.mp4` before handing it over.
4. Web-page motion (scroll effects on a live site, not a video file) belongs to **frontend** (`modes/frontend/cinematic.md`).

## Cross-domain pairing (full use)

- Video frames follow frontend design rules: anti-slop and impeccable apply to frames the same way they apply to pages.
- HyperFrames compositions can reuse GSAP patterns from `modes/frontend/cinematic.md`.
- Transcript → captions: an SRT from transcription.md feeds a HyperFrames caption layer, or `raea cut`.
- Brand kits: designlang (frontend) is #1 for extracting a site's design system; `raea brand DOMAIN` is the quick #2 inside raea projects.
- Product-UI demo for a landing page (live React, not MP4) → [[modes/frontend/stageshow]]. Need it as an MP4? Film it, or rebuild it in HyperFrames.
- Interactive decks: HyperFrames `slideshow` also serves documents (presentations).
- Higgsfield can also build and deploy simple websites and post to TikTok. Route there from frontend or marketing only when the user asks for that specific service.

## Pitfalls

- Video ≠ web animation. An MP4 deliverable belongs to this domain. A live webpage belongs to frontend/cinematic.
- Licensing: NullMotion has **no license** (study only). Avatar Lab is **AGPL-3.0**. HyperFrames is Apache-2.0. raea is FSL-1.1 (fine for client work, not for a competing render product). Higgsfield output follows its plan's terms. Bang Motion and claude-animation-skills are MIT, motionmaxxing Apache-2.0.
- HyperFrames renders headless Chrome frame by frame, so long 4K renders are slow. raea is far faster but only 6 days old on Windows, so pin its version per project.
- Higgsfield spends credits: check `balance` or get a quote, and confirm with the user before any paid generation.

## Heavier / alternative speech models (reference)

nvidia-nemo (NVIDIA, 18.7k+ stars) is a PyTorch toolkit of state-of-the-art open ASR/TTS models (Parakeet, Canary) — reach for it instead of the offline sherpa-onnx/whisper setup in [transcription.md](transcription.md) when a project specifically needs higher transcription accuracy or GPU-scale streaming throughput than that setup provides. It is a model/toolkit layer, not something installed as a Claude Code skill.

transcribe-cpp (handy-computer/transcribe.cpp, 2.2k+ stars, Mozilla.ai-backed) is a `ggml`-based C/C++ STT inference library with a broader model catalogue than sherpa-onnx and native Rust/Swift/TS bindings plus GPU acceleration (Metal/Vulkan/CUDA/HIP) — reach for it when a needed model family isn't in sherpa-onnx, or the consuming app isn't Python.

piper-tts (OHF-Voice/piper1-gpl, 6.5k+ stars, Open Home Foundation) is a local, free, offline TTS engine — the voiceover counterpart to the STT tools above. Reach for it over image-gen's Gemini/HF TTS when no API key or quota/cost is preferred; added 2026-11-30 as Chatterbox TTS (a prior open alternative) was retired.

