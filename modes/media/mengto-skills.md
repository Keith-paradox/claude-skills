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

## Catalogue (109 skills, generated from upstream frontmatter)

Paths are relative to this file. Open the skill's `SKILL.md` and follow it; its `references/`, `scripts/` and `demo/` sit beside it.

### 3d: Three.js scenes, materials, light, water, sky (36)

| Skill | What it does |
|---|---|
| [3d-cloth-material](mengto/3d/3d-cloth-material/SKILL.md) | Build convincing woven cloth in Three.js, with a thread-level weave normal map, sheen and anisotropic highlights, folds that never stretch the texture, hems with thickness, stitches,… |
| [3d-construction-sequence](mengto/3d/3d-construction-sequence/SKILL.md) | Animate existing Three.js architecture or equipment assembling from a structural wireframe into finished solids. |
| [3d-falling-leaves](mengto/3d/3d-falling-leaves/SKILL.md) | Build recognizable falling leaves in world space using instanced geometry, independent tumble, coupled sideways drift, shared wind, scene occlusion, and camera-aware recycling. |
| [3d-feature-objects](mengto/3d/3d-feature-objects/SKILL.md) | Build a responsive feature grid with individual lit 3D objects that turn on hover and ease back into their composed poses. |
| [3d-four-seasons](mengto/3d/3d-four-seasons/SKILL.md) | Add coordinated spring, summer, fall, and winter states to a 3D scene, blending foliage, sunlight, sky, ground materials, snow, and particles without rebuilding the world. |
| [3d-harbour-water](mengto/3d/3d-harbour-water/SKILL.md) | Build sheltered waterfronts in Three.js with depth-aware reflections of docks and signs, rain rings, boats that ride the swell, and wakes that follow turns. |
| [3d-high-poly-models](mengto/3d/3d-high-poly-models/SKILL.md) | Create or integrate highly detailed 3D models with smooth silhouettes, shaped surfaces, believable bevels, and close-up geometry, then prepare suitable runtime LODs and loading. |
| [3d-high-resolution-textures](mengto/3d/3d-high-resolution-textures/SKILL.md) | Build sharp, physically coherent high-resolution materials for 3D rendering with appropriate PBR maps, texel density, UV direction, mipmaps, anisotropic filtering, and progressive asset… |
| [3d-kasumidera-ultra-realism](mengto/3d/3d-kasumidera-ultra-realism/SKILL.md) | Build or art-direct walkable Three.js environments in Kasumidera’s painterly ultra-realism style. |
| [3d-metal-material](mengto/3d/3d-metal-material/SKILL.md) | Build hyperrealistic PBR metal in Three.js: steel, brass, gold, copper and iron as true conductors (metalness 1, measured F0 tint, no albedo) with roughness-varied finishes (polished,… |
| [3d-modular-buildings](mengto/3d/3d-modular-buildings/SKILL.md) | Model human-scale buildings for a real-time 3D environment. |
| [3d-orbit-inspect-demo](mengto/3d/3d-orbit-inspect-demo/SKILL.md) | Make a 3D object lean around on hover and open a full inspect view on click. |
| [3d-paper-material](mengto/3d/3d-paper-material/SKILL.md) | Build a paper sheet in Three.js that reads as paper up close — washi, cotton rag or kraft with baked fibre and tooth relief, laid and chain lines, a torn deckle edge with frayed fibres,… |
| [3d-retina-resolution](mengto/3d/3d-retina-resolution/SKILL.md) | Render a 3D canvas sharply on Retina and HiDPI displays, including explicit 200 percent resolution, synchronized renderer and post-processing sizes, correct pointer coordinates, and… |
| [3d-sky-background](mengto/3d/3d-sky-background/SKILL.md) | Create a camera-correct sky background for a 3D scene with a procedural atmosphere or panorama, horizon haze, aligned sunlight, and coherent environment lighting. |
| [3d-sky-rays](mengto/3d/3d-sky-rays/SKILL.md) | Add sun shafts and crepuscular rays to a Three.js or equivalent 3D scene, using scene occlusion, a projected sun position, controlled foreground spill, and scalable post-processing. |
| [3d-survey-scan](mengto/3d/3d-survey-scan/SKILL.md) | Add a replayable world-space survey pulse to an existing Three.js scene. |
| [3d-ultra-realistic-water](mengto/3d/3d-ultra-realistic-water/SKILL.md) | Build an ultra-realistic open ocean in Three.js with a deep-water Gerstner spectrum shaded per pixel from analytic derivatives, each wave faded at its own pixel footprint, plus Fresnel… |
| [3d-underwater-god-rays](mengto/3d/3d-underwater-god-rays/SKILL.md) | Add volumetric underwater god rays to a Three.js scene, marching one drifting swell field along every view ray at half resolution so the light shafts converge on the sun, parallax with… |
| [3d-virtual-tour](mengto/3d/3d-virtual-tour/SKILL.md) | Build guided and interactive virtual tours through a 3D environment with authored camera paths, room and floor-plan navigation, orbit inspection, smooth mode handoffs, and progressive… |
| [3d-wood-lighting-scorecard](mengto/3d/3d-wood-lighting-scorecard/SKILL.md) | Light carved wood in a dark room in three.js, with procedural grain and pores, one warm key through a window, soft shadows that touch, light shafts, background rays and dust, then score… |
| [3d-wood-material](mengto/3d/3d-wood-material/SKILL.md) | Build convincing timber for Three.js as one procedural MeshPhysicalMaterial with growth rings, cathedral figure, pores, medullary rays, checks, tool marks, end grain, and oil, wax, or… |
| [animate-procedural-birds](mengto/3d/animate-procedural-birds/SKILL.md) | Build and animate a small bird in Three.js with a recognizable species silhouette, folding wings, independent head and tail motion, grounded toes and a shadow that holds up in close shots. |
| [control-camera-lenses](mengto/3d/control-camera-lenses/SKILL.md) | Add photographic focal length, sensor fit, subject tracking and depth-aware shallow focus to a Three.js scene. |
| [endless-riding-parallax](mengto/3d/endless-riding-parallax/SKILL.md) | Use for motorcycle rides and endless runners that need nearby ground to pass quickly while a distant castle or mountain range moves slowly. |
| [forest-floor-specimen](mengto/3d/forest-floor-specimen/SKILL.md) | Model an animated 3D botanical study with fern fronds, folded pinnae, a moss cushion and grounded stones for a light editorial Journey section. |
| [hover-particle-dissolve](mengto/3d/hover-particle-dissolve/SKILL.md) | Make a hovered 3D surface break into grains around the actual pointer hit and reassemble when the pointer leaves. |
| [interactive-topography](mengto/3d/interactive-topography/SKILL.md) | Create thin elevation contours for a historical map and a raised relief view with interactive years, localized hover highlights and a press-triggered seismic particle wave. |
| [light-a-threejs-workspace](mengto/3d/light-a-threejs-workspace/SKILL.md) | Construct a procedural Three.js desk interior with textured furniture, a window and blinds, shadowed volumetric daylight, and coupled lighting presets. |
| [model-threejs-control-icons](mengto/3d/model-threejs-control-icons/SKILL.md) | Model and light detailed Three.js icons for small interface controls. |
| [perching-butterfly](mengto/3d/perching-butterfly/SKILL.md) | Animate a small 3D butterfly that banks in flight, approaches an actual plant surface, settles with hinged wings and takes off when disturbed. |
| [relight-painted-surfaces](mengto/3d/relight-painted-surfaces/SKILL.md) | Add pointer-driven lighting to a 2D painting, sprite, or holographic card using separate depth, normal, and roughness maps. |
| [ride-particles-and-clouds](mengto/3d/ride-particles-and-clouds/SKILL.md) | Use for forward motion through pollen, seeds or rain below moving 3D cloud layers. |
| [rig-modular-characters](mengto/3d/rig-modular-characters/SKILL.md) | Turn an existing character design into a modular, animated 3D character with separate face and hair, fitted armor, a Blender control rig, baked hair and cloth, a Three.js viewer and a… |
| [scroll-fisheye-dolly-zoom](mengto/3d/scroll-fisheye-dolly-zoom/SKILL.md) | Use for a scroll or pinch camera that widens from a normal lens into a mild fisheye while the rider, vehicle or portrait stays framed. |
| [woodland-chapter-cameras](mengto/3d/woodland-chapter-cameras/SKILL.md) | Stage a live Three.js valley with a creek, instanced trees and layered fog across a hero, story chapter and footer using distinct scroll-driven camera poses. |

### codex: voiceover, screen-recording video, images, game tech (5)

| Skill | What it does |
|---|---|
| [browser-video-recording](mengto/codex/browser-video-recording/SKILL.md) | Create polished 60 fps 4:3 4K browser screen-recording style videos from Codex in-app browser captures, with browser-only crop, natural macOS cursor styling, deliberate click… |
| [codex-gpt-image-2-5-flare](mengto/codex/codex-gpt-image-2-5-flare/SKILL.md) | Generate or edit artwork with built-in Codex image gen, especially transparent PNG ornaments, game sprites, emblems, and UI graphics. |
| [elevenlabs-tts](mengto/codex/elevenlabs-tts/SKILL.md) | Generate ElevenLabs text-to-speech audio from scripts or inline text using local voice profiles. |
| [generate-reference-inspired-brand-worlds](mengto/codex/generate-reference-inspired-brand-worlds/SKILL.md) | Generate multiple original brand campaign worlds from a supplied visual reference while controlling how close the new work feels without copying protected signature elements. |
| [implement-fog-of-war](mengto/codex/implement-fog-of-war/SKILL.md) | Implement, tune, debug, or validate soft wall-aware fog of war and gameplay perception in Three.js action games. |

### game-combat: combat animation and skill VFX (6)

| Skill | What it does |
|---|---|
| [fire-smoke-skill-vfx](mengto/game-combat/fire-smoke-skill-vfx/SKILL.md) | Build the effects of a fire skill as one visual language in Three.js. |
| [game-dev-combat-animation](mengto/game-combat/game-dev-combat-animation/SKILL.md) | Build, fix and review character combat animations (melee strikes, bow shots, spell casts, skills, monster attacks, whole move sets) so they read like Diablo IV, Baldur's Gate 3 or Elden… |
| [game-dev-combat-skill-polish](mengto/game-combat/game-dev-combat-skill-polish/SKILL.md) | Score a game's combat skills and spells out of 10 with blind judges, then raise the weakest to a bar, for timing and readability (does a skill read as itself, does the blow land when it… |
| [ice-frost-skill-vfx](mengto/game-combat/ice-frost-skill-vfx/SKILL.md) | Build the effects of an ice and frost skill as one visual language in Three.js. |
| [lightning-energy-skill-vfx](mengto/game-combat/lightning-energy-skill-vfx/SKILL.md) | Build the effects of a close-combat energy skill as one visual language in Three.js. |
| [water-crystal-skill-vfx](mengto/game-combat/water-crystal-skill-vfx/SKILL.md) | Build the effects of a water and crystal skill as one visual language in Three.js. |

### game-development: Three.js browser games (35)

| Skill | What it does |
|---|---|
| [animate-3d-construction](mengto/game-development/animate-3d-construction/SKILL.md) | Animate the assembly of placeable structures and upgrades in a 3D game. |
| [author-game-foley](mengto/game-development/author-game-foley/SKILL.md) | Design and integrate short, synchronized gameplay sound effects for actions such as building, harvesting and mining. |
| [author-game-levels](mengto/game-development/author-game-levels/SKILL.md) | Author or revise readable, flat-world Three.js game levels. |
| [build-3d-character-selector](mengto/game-development/build-3d-character-selector/SKILL.md) | Make an original 3D cast from identity and full-body references, prepare textured GLBs for the browser, and build a full-body character selection screen with rotation, material lighting… |
| [build-game-audio-feedback](mengto/game-development/build-game-audio-feedback/SKILL.md) | Design or implement responsive audio feedback for a Three.js or web game. |
| [build-game-camera-controls](mengto/game-development/build-game-camera-controls/SKILL.md) | Implement or tune Three.js game cameras. |
| [build-game-changelog](mengto/game-development/build-game-changelog/SKILL.md) | Design, implement, backfill, audit, and release in-game changelogs with contiguous versioning, deployment provenance, menu-state navigation, accessible toggle, close, and Escape… |
| [build-game-inventory](mengto/game-development/build-game-inventory/SKILL.md) | Build or repair game inventory, loot, equipment, tooltips, drag-and-drop, persistence, and progression systems. |
| [build-game-map-editor](mengto/game-development/build-game-map-editor/SKILL.md) | Build, extend, or audit production-linked browser map editors for Three.js and isometric games. |
| [build-game-monster-system](mengto/game-development/build-game-monster-system/SKILL.md) | Build, integrate, audit, or refactor rigged monsters for Three.js and web action games. |
| [build-hybrid-game-assets](mengto/game-development/build-hybrid-game-assets/SKILL.md) | Plan, create, integrate, or audit a hybrid asset pipeline for a Three.js or web game. |
| [build-isometric-arpg](mengto/game-development/build-isometric-arpg/SKILL.md) | Build or extend a playable isometric action RPG in Three.js, React, or similar web technology. |
| [build-lens-raindrops](mengto/game-development/build-lens-raindrops/SKILL.md) | Add camera-space water drops, rain on glass and windshield beads that bend the live scene. |
| [build-mobile-threejs-games](mengto/game-development/build-mobile-threejs-games/SKILL.md) | Build, tune, or test a Three.js game for mobile web. |
| [build-point-cloud-scan](mengto/game-development/build-point-cloud-scan/SKILL.md) | Build animated 3D scans from actual mesh topology in Three.js or WebGL. |
| [build-retrofuturistic-3d-worlds](mengto/game-development/build-retrofuturistic-3d-worlds/SKILL.md) | Build a realistic retrofuturistic Three.js district from code, from reference and road layout to period architecture, wet materials, lighting, cockpit presentation and repeatable… |
| [build-rigged-game-assets](mengto/game-development/build-rigged-game-assets/SKILL.md) | Create, integrate, or audit production-ready rigged 3D characters and monsters with a main model, skeleton, animation library, sockets, collision contracts, separate character equipment,… |
| [build-threejs-enemy-systems](mengto/game-development/build-threejs-enemy-systems/SKILL.md) | Build or refactor reusable, data-driven enemy archetype and moveset systems for Three.js action games. |
| [build-ultra-realistic-game-interiors](mengto/game-development/build-ultra-realistic-game-interiors/SKILL.md) | Build or refine photoreal, walkable first-person interiors in Three.js. |
| [build-vesperfall-review-assets](mengto/game-development/build-vesperfall-review-assets/SKILL.md) | Build truthful Vesperfall asset-library review pairs from transparent PNG references and live Three.js, FBX, or img2threejs models. |
| [character-turnaround-sheet](mengto/game-development/character-turnaround-sheet/SKILL.md) | Design an original game or web character and make the pictures a 3D model is built from - a written brief, a mood board made from words, a few concepts, a clean turnaround sheet (front,… |
| [create-game-vfx](mengto/game-development/create-game-vfx/SKILL.md) | Create readable, performance-safe Three.js game visual effects. |
| [design-action-combat](mengto/game-development/design-action-combat/SKILL.md) | Design, implement, tune, or test readable tactical action combat for web games. |
| [design-game-encounters](mengto/game-development/design-game-encounters/SKILL.md) | Design, implement, tune, or test Three.js action-game encounters. |
| [design-glass-game-hud](mengto/game-development/design-glass-game-hud/SKILL.md) | Design translucent toolbars, anchored inspectors and upgrade menus over moving 3D gameplay. |
| [game-dev-character-model](mengto/game-development/game-dev-character-model/SKILL.md) | Create a realistic, AAA-looking 3D character model for a game or web scene, from a description or a reference video/image, as a textured, rigged GLB standing in a relaxed pose in a lit… |
| [image-to-3d-character](mengto/game-development/image-to-3d-character/SKILL.md) | Turn an approved character image into a consistent multiview reference, a textured Tripo master, and a grounded, rigged character with a verified idle for a Three.js game. |
| [image-to-rigged-character](mengto/game-development/image-to-rigged-character/SKILL.md) | Turn a character's front (and back) view into a textured, rigged, animated 3D model that plays idle, walk and run in three.js. |
| [model-procedural-3d-cars](mengto/game-development/model-procedural-3d-cars/SKILL.md) | Model a playable fleet directly in Three.js from front, side and rear references. |
| [optimize-threejs-games](mengto/game-development/optimize-threejs-games/SKILL.md) | Profile, diagnose, and improve Three.js or WebGL game performance without regressing gameplay. |
| [ship-web-games](mengto/game-development/ship-web-games/SKILL.md) | Package, deploy, and verify a playable Three.js or web game. |
| [site-3d-game-structures](mengto/game-development/site-3d-game-structures/SKILL.md) | Build placeable houses, castles, walls and bridges for a 3D game. |
| [test-playable-web-games](mengto/game-development/test-playable-web-games/SKILL.md) | Test a playable browser game end to end with deterministic fixtures and real browser evidence. |
| [texture-3d-game-landscapes](mengto/game-development/texture-3d-game-landscapes/SKILL.md) | Texture navigable 3D landscapes with grounded transitions between meadow, gravel, rock, water margins and snow. |
| [tune-enemy-ai](mengto/game-development/tune-enemy-ai/SKILL.md) | Build, debug, balance, or test combat enemy AI for playable action games. |

### illustration: hand-written SVG illustration styles (14)

| Skill | What it does |
|---|---|
| [illustration-bold-pop](mengto/illustration/illustration-bold-pop/SKILL.md) | Draws hand-authored SVG spot illustrations in a bold pop-geometric style for design and coding scenes. |
| [illustration-flat](mengto/illustration/illustration-flat/SKILL.md) | Draws flat vector illustrations as SVG cards (480x360): slim, long-limbed people acting out one design or coding moment with one hero prop. |
| [illustration-flat-with-black](mengto/illustration/illustration-flat-with-black/SKILL.md) | Draws flat vector spot illustrations of tall, long-legged people doing design and coding things, with solid black as a main colour. |
| [illustration-framed-panel](mengto/illustration/illustration-framed-panel/SKILL.md) | Draws original design-and-coding scenes as SVG cards (480x360) in a framed-panel cartoon style. |
| [illustration-grainy-gouache](mengto/illustration/illustration-grainy-gouache/SKILL.md) | Draws original cosy animal scenes as hand-authored SVG cards (480x360) in a grainy gouache, risograph-like style. |
| [illustration-halftone-line](mengto/illustration/illustration-halftone-line/SKILL.md) | Draws hand-authored SVG spot illustrations in a halftone line style for design and coding scenes. |
| [illustration-ink-sketch](mengto/illustration/illustration-ink-sketch/SKILL.md) | Draws hand-inked cartoon critters and living objects as SVG cards (480x360), each acting out a coding or design idea. |
| [illustration-isometric-mono](mengto/illustration/illustration-isometric-mono/SKILL.md) | Draws true-isometric diorama illustrations of developer and design workspaces in one green ramp, generated as SVG with a bundled scene kit. |
| [illustration-line-interior](mengto/illustration/illustration-line-interior/SKILL.md) | Draws original hand-written SVG spot scenes in the Line interior style, wide airy rooms or terraces where slim, realistic people do design and coding work. |
| [illustration-one-line](mengto/illustration/illustration-one-line/SKILL.md) | Draws original hand-written SVG spot illustrations in the One-line style, joyful action figures doing design and coding work. |
| [illustration-outlined-cartoon](mengto/illustration/illustration-outlined-cartoon/SKILL.md) | Draws original hand-authored SVG spot illustrations in an outlined cartoon style for design and coding subjects. |
| [illustration-teal-spot](mengto/illustration/illustration-teal-spot/SKILL.md) | Draws original spot illustrations of one hero object as SVG cards (480x360) in a teal-on-white style. |
| [illustration-two-colour-brush](mengto/illustration/illustration-two-colour-brush/SKILL.md) | Draws original design and coding scenes as hand-authored SVG cards (480x360) in a two-colour brush-marker style. |
| [illustration-vintage-emblem](mengto/illustration/illustration-vintage-emblem/SKILL.md) | Draws original hand-authored SVG badge illustrations in a vintage emblem style for design and coding subjects. |

### media: explainer/reel video, avatars, stock images (7)

| Skill | What it does |
|---|---|
| [aura-asset-images](mengto/media/aura-asset-images/SKILL.md) | Use when you need high-quality stock-style images from Aura Assets (aura.build/assets) similar to Unsplash for design mockups and marketing: backgrounds, abstract wallpapers,… |
| [create-ai-avatar](mengto/media/create-ai-avatar/SKILL.md) | Make an AI avatar of yourself that looks and sounds like you. |
| [digital-twin](mengto/media/digital-twin/SKILL.md) | Build a digital twin of yourself, meaning photoreal stills of you in your own real room, talking video clips of you, and lines in your own cloned voice, that people who know you accept… |
| [html-explainer-video](mengto/media/html-explainer-video/SKILL.md) | Turn a product, a feature or an idea into a finished one-minute explainer video in any look: a script (hook, benefit, quick tutorial, try it), a voice whose words are the clock, HTML… |
| [html-reel](mengto/media/html-reel/SKILL.md) | Turn a tweet, a video, a YouTube video or a landing page into a 9:16 reel (Instagram Reels, TikTok, Shorts) that says what the source says and looks like it, with every cut on a word. |
| [unsplash-asset-images](mengto/media/unsplash-asset-images/SKILL.md) | Use when you need to pick high-quality Unsplash images for product/design assets (avatars, headshots, portraits, large website backgrounds, and abstract wallpapers) and output real… |
| [url-to-motion-design](mengto/media/url-to-motion-design/SKILL.md) | Turn a launch film, product video or post at a URL (an X or Twitter post, YouTube, Vimeo, a direct video link) into Fil HTML motion scenes. |

### video-editing: shorts, tutorials, release (6)

| Skill | What it does |
|---|---|
| [landing-page-to-tutorial](mengto/video-editing/landing-page-to-tutorial/SKILL.md) | Run the whole chain for a long YouTube tutorial (15 to 25 minutes) that starts by designing and building landing pages with a coding model and ends with the released video, its free… |
| [long-video-to-short](mengto/video-editing/long-video-to-short/SKILL.md) | Turn a finished long video (a tutorial, a making-of, a first impression) into a 60-second 9:16 short for Instagram Reels, YouTube Shorts and TikTok, at 1080 × 1920, 60 fps and under 30… |
| [room-short-9x16](mengto/video-editing/room-short-9x16/SKILL.md) | Make a 60-second 9:16 short from a finished long video, set in the creator's own 3D room. |
| [short-release](mengto/video-editing/short-release/SKILL.md) | Release a finished 9:16 short on Instagram, YouTube Shorts and TikTok and close the release out. |
| [short-twin-camera](mengto/video-editing/short-twin-camera/SKILL.md) | Recut a finished vertical short with the creator’s trained HeyGen Avatar 6 twin below the demo. |
| [tiktok-post](mengto/video-editing/tiktok-post/SKILL.md) | Post or schedule a video on TikTok through TikTok Studio on the web, in the built-in browser pane, so it goes out public with its caption, the AI-generated label and the right settings. |

## Pitfalls

- 3D here means Three.js **in a browser**. A rendered 3D video, turntable or flythrough is still raea's job.
- Paid paths (HeyGen, ElevenLabs, RunPod in `room-short-9x16`): quote first and wait for the user's yes, the same rule as Higgsfield credits.
- Fil-specific steps (assemble in Fil over MCP, Fil post nodes) have no equivalent here: assemble in HyperFrames, post through the marketing domain.
- `demo/` folders lost their images, audio, video and bundled `three.min.js`. Point a demo's three.js `<script>` at a CDN before opening it.
- Several video-editing skills describe Meng's own channel. Keep the method, swap the person, voice and room for the user's.
- Run `raea check` on any MP4 these produce, as with every video.
- Never edit vendored files in place; update by re-running the ingest (see `mengto/NOTICE.md`).

