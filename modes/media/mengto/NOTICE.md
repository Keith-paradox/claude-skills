Vendored from https://github.com/MengTo/Skills at commit d84065d6b19f4a2cf69b550e342d651a82411840 (2026-12-03, MIT, Copyright (c) 2026 Meng To; see LICENSE).

This folder: 3d (36), game-development (35), game-combat (6), illustration (14), media (7), video-editing (6 of 9) and 5 codex skills (elevenlabs-tts, browser-video-recording, gpt-image flare, fog of war, brand worlds): 109 skills. Upstream `agent-skills/<category>/<skill>/` layout kept, so links inside a category still resolve. Index and routing: [../mengto-skills.md](../mengto-skills.md).

The collection is split by what each skill produces: web → modes/frontend/mengto, 3D/games/illustration/video → modes/media/mengto, workflow → modes/engineering/mengto.

Left upstream on purpose (not copied): every video, audio, 3D model and binary file; images unless a kept .md links to them; all bundled `three*.min.js` copies (load Three.js from npm/CDN); 15 built files over 500 KB (mostly demo index.html bundles). See the running demos at https://github.com/MengTo/Skills/blob/main/DEMOS.md.

Skipped as Meng-only: codex/write-like-meng-on-x, codex/x-bookmark-quote-posts, workflow/workflow-threads-manager, workflow/release-threeui-demo, video-editing/genjutsu-scene, video-editing/making-of-film, video-editing/sponsored-tutorial-film.

Update: clone upstream to an empty temp folder, delete modes/{frontend,media,engineering}/mengto/<category> folders, then run `node modes/frontend/mengto/_ingest/ingest.mjs <clone> modes manifest.json` and `node modes/frontend/mengto/_ingest/compose.mjs manifest.json modes modes/frontend/mengto/_ingest/headers`, and bump the commit here. Do not edit vendored files in place.

`mengto-skills.md` is generated: edit `_ingest/headers/<domain>.md` / `<domain>.footer.md` (in modes/frontend/mengto/), then re-run compose.mjs.
