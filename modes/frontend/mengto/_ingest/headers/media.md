---
name: mengto-skills
domain: media
description: MengTo/Skills, media half. 109 vendored skills - 36 Three.js 3D scene/material/light/water/sky playbooks, 41 browser-game and combat-VFX skills, 14 hand-written SVG illustration styles, HTML explainer/reel video, digital-twin avatars, stock images and short-form release workflows.
source: https://github.com/MengTo/Skills
license: MIT
updated: 2026-12-03
---

# MengTo/Skills: media half (Meng To)

Meng To's designer skill collection (MIT), pinned at commit `d84065d` (2026-12-03). Vendored at [mengto/](mengto/) (see `mengto/NOTICE.md`). **Not** linked as native skills: find the skill below, open its `SKILL.md`, follow it. Web-design skills live in [[modes/frontend/mengto-skills]], workflow skills in [[modes/engineering/mengto-skills]].

**Written for Codex.** Read "the Codex browser" as Playwright and "Codex image gen" as [[modes/media/image-gen]]. Some game scripts launch Chrome with macOS flags (`--use-angle=metal`) and a Mac Chrome path; set the Windows path first. Demo images, video, audio, the bundled `three.min.js` copies and built bundles over 500 KB stay upstream (https://github.com/MengTo/Skills, `DEMOS.md`); load Three.js from npm/CDN.

**Paid services.** `media/create-ai-avatar`, `media/digital-twin`, the video-editing shorts and `codex/elevenlabs-tts` use HeyGen and ElevenLabs. Meng's video skills assemble in **Fil**, Meng's own video editor over MCP, which the user doesn't have; their framework-free scene engines (`scripts/explainer.js`, `scripts/reel-clock.js`, `scripts/render-frames.mjs`) still work. Quote and confirm with the user before any paid call.

## Everything it does, and when to pick it

| Capability | Skills | Pick it when… |
|---|---|---|
| Interactive Three.js scenes in a browser | `3d/*`: sky-background, sky-rays, ultra-realistic-water, harbour-water, underwater-god-rays, four-seasons, falling-leaves, virtual-tour, survey-scan, modular-buildings, control-camera-lenses, scroll-fisheye-dolly-zoom | A live WebGL scene in a page or app (code the user owns). For a rendered 3D **video** use raea |
| Materials, light and resolution | 3d-wood/metal/paper/cloth-material, 3d-high-resolution-textures, 3d-high-poly-models, 3d-retina-resolution, light-a-threejs-workspace, relight-painted-surfaces, 3d-wood-lighting-scorecard | Making a Three.js scene look real; the scorecard scripts measure lighting |
| Living details | animate-procedural-birds, perching-butterfly, forest-floor-specimen, ride-particles-and-clouds, hover-particle-dissolve, interactive-topography, rig-modular-characters | Small creatures, particles and hover interactions inside a 3D scene |
| Full Three.js browser game | `game-development/*` (start at its README "Choose the right skill"): camera, levels, encounters, enemy AI, inventory, map editor, HUD, audio/foley, mobile, optimisation, `test-playable-web-games`, `ship-web-games` | A real game codebase, beyond a raea playable demo |
| Combat feel and skill VFX | `game-combat/*`: fire-smoke, ice-frost, lightning-energy, water-crystal VFX, combat animation and polish | Attack animation, hit feel, elemental spell effects |
| Game assets from images | image-to-3d-character, image-to-rigged-character, character-turnaround-sheet, build-rigged-game-assets, model-procedural-3d-cars, texture-3d-game-landscapes | Character sheets, rigged models and terrain for a game |
| SVG illustration in a named style | `illustration/*` (14: flat, flat-with-black, outlined-cartoon, bold-pop, halftone-line, one-line, ink-sketch, isometric-mono, grainy-gouache, vintage-emblem, …), each with a palette, drawing kit and `scripts/render.mjs` lint loop | Editable vector spot illustrations for a site, doc or deck |
| One-minute explainer video | `media/html-explainer-video` | Script structure (hook, benefit, quick tutorial, ask) and voice-as-clock method; build it in HyperFrames |
| Tweet / video / page → 9:16 reel | `media/html-reel` | Same: the cut-on-a-word method, rendered in HyperFrames |
| Launch film → motion scenes | `media/url-to-motion-design` | Capture a film's 5–10 best shots and rebuild them as HTML scenes (#2 after HyperFrames `reverse-any-video`) |
| Digital twin of a real person | `media/create-ai-avatar`, `media/digital-twin` | The user's own face and cloned voice saying new lines (HeyGen + ElevenLabs, paid) |
| Stock images | `media/unsplash-asset-images`, `media/aura-asset-images` | Real photo URLs for mockups, backgrounds and headshots |
| Long video → short, and release | `video-editing/*`: long-video-to-short, room-short-9x16, short-twin-camera, landing-page-to-tutorial, short-release, tiktok-post | Cutting a 60 s 9:16 short from a finished long video, then posting it |
| Browser screen-recording video | `codex/browser-video-recording` | A polished cursor-and-zoom recording of a web app (Codex-built; on Windows use Playwright `recordVideo` + its framing rules) |
| Voiceover (ElevenLabs) | `codex/elevenlabs-tts` (`scripts/generate_voice.py`, needs `ELEVENLABS_API_KEY`) | The user wants ElevenLabs voices specifically |
| Brand campaign worlds | `codex/generate-reference-inspired-brand-worlds` | Several original campaign directions from one reference image, with an originality dial |
| Fog of war | `codex/implement-fog-of-war` | Line-of-sight visibility in an isometric Three.js game |
| Transparent sprites | `codex/codex-gpt-image-2-5-flare` | Codex-only image gen; in Claude Code use image-gen with its prompt rules |

Cross-routes: web-page effects and scroll storytelling → [[modes/frontend/mengto-skills]]; posting a short also appears in [[modes/marketing/SKILL]].
