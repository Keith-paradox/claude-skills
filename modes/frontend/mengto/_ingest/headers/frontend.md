---
name: mengto-skills
domain: frontend
description: MengTo/Skills, web half. 121 vendored skills - 106 web-design technique, effect and style-system playbooks (GSAP, scroll, WebGL, glass, dither, layouts, page types), 7 UI skills including no-ai-design-slop, and the reference capture to super-prompt workflows.
source: https://github.com/MengTo/Skills
license: MIT
updated: 2026-12-03
---

# MengTo/Skills: frontend half (Meng To)

Meng To's designer skill collection (MIT), pinned at commit `d84065d` (2026-12-03). Vendored at [mengto/](mengto/) (see `mengto/NOTICE.md`). These are **not** linked as native skills, so they cost no context until used: find the skill below, open its `SKILL.md`, follow it. The 3D, game, illustration and video half lives in [[modes/media/mengto-skills]]; the workflow half in [[modes/engineering/mengto-skills]].

**Written for Codex.** Read "the Codex browser" / "in-app browser" as Playwright, "Sites" as a local static page, and "Codex image gen" as [[modes/media/image-gen]] (Gemini). A few scripts assume macOS (`--use-angle=metal`, Chrome path): pass the Windows Chrome path or `/opt/pw-browsers/chromium` instead. Demo images, the bundled `three.min.js` copies and 15 built bundles over 500 KB were left upstream: load Three.js from npm/CDN (`three`, r170 where a demo pins it) and see the running demos at https://github.com/MengTo/Skills (`DEMOS.md`).

## Everything it does, and when to pick it

| Capability | Skills | Pick it when… |
|---|---|---|
| Video of a design → recreation prompt | `codex/video-to-superprompt` | The user shares a screen recording of a site, landing page or animation and wants it rebuilt or used as inspiration. Pair with `/watch` for the frames |
| Existing HTML → reusable per-effect prompts | `codex/html-to-interaction-prompts` | Lift one section, animation, button, hover state or WebGL effect out of a page as its own prompt |
| Full-page capture of hard pages | `codex/stitched-full-page-capture` (+ `scripts/stitch_full_page_capture.mjs`) | Playwright `fullPage` shots come out blank, grey or cut off on lazy-loaded, scroll-animated, Framer or WebGL pages |
| Inspiration loop | `codex/daily-ui-inspiration-capture` → `codex/build-daily-inspiration-sites` | Collect strong landing pages into a dated prompt pack, then build five original pages from it |
| Originality check vs references | `codex/audit-reference-originality` | Before shipping anything built from a reference: plagiarism and signature-element risk |
| Image-first page design | `web-design/image-to-code` | One-shot landing page where the user wants a generated look built to match; design-options still comes first when they want to pick |
| AI-slop second pass | `ui/no-ai-design-slop` (+ `ARTICLE.md`), `ui/audit-ai-design-slop` | **#2 after anti-slop**: second review pass before the Delivery Gate (added 2026-12-03) |
| Named effects | `web-design/*` effect skills: gradient-border-flashlight, progressive-blur, masked-reveal, marquee-loop, liquid-metal-border, css-border-gradient, css-alpha-masking, beautiful-shadows, dither-*, shaders-cursor-ripples, pointer-trail-emitter, reveal-hover-effect, … | The user names a specific effect that [cinematic.md](cinematic.md) has no module for |
| Scroll storytelling and 3D-on-the-web | cinematic-gsap-lenis-motion-system, gsap-scrolltrigger-storytelling, scroll-scrubbed-*, horizontal-scroll-scenes, build-threejs-scroll-worlds, threejs-*, webgl-*, globe-gl, matterjs, vantajs, unicorn-studio | Scroll-driven or WebGL pages; check cinematic.md first, use these for the deeper recipe |
| Style systems | blue-cloudy-clean-modern, dark-glass-clean-layout, orange-clean-paper-saas, neoclassical-ledger-ui, solar-duotone-bold, technical-wireframe-info-layout, editorial-*, … | Ready-made looks: good **option sources for a design-options picker**, never a silent default |
| Glass and tactile controls | `ui/refract-liquid-glass`, `ui/moss-glass-controls`, `ui/shade-glass-button-press`, `ui/segmented-field-menu`, skeuomorphic-ui | Liquid-glass or skeuomorphic buttons, toggles and menus |
| Page types | landing-page, pricing-page, company-logos, number-details, product-proof-saas, awwwards-quality builds | Section and page structure for marketing pages |
| Animation performance | `codex/optimize-web-animations` | Jank, memory growth or long-session slowdown from rAF loops, GSAP, Three.js, marquees |
| Package a built effect as a skill | `codex/web-technique-to-skill` | The user wants a technique they approved turned into a reusable skill (skill-creator stays #1 for general skills) |

Cross-routes into other domains: Three.js/WebGL scenes, games, SVG illustrations and HTML-to-video live in [[modes/media/mengto-skills]]; iterate-until-verified, score-to-target and ship-change live in [[modes/engineering/mengto-skills]].
