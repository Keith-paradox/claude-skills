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

## Catalogue (121 skills, generated from upstream frontmatter)

Paths are relative to this file. Open the skill's `SKILL.md` and follow it; its `references/`, `scripts/` and `demo/` sit beside it.

### codex: reference capture, prompt packs, originality, animation perf (8)

| Skill | What it does |
|---|---|
| [audit-reference-originality](mengto/codex/audit-reference-originality/SKILL.md) | Audit a website or digital experience against its supplied source references for originality and plagiarism risk. |
| [build-daily-inspiration-sites](mengto/codex/build-daily-inspiration-sites/SKILL.md) | Turn a completed daily UI inspiration capture into exactly five original landing-page builds, one per separate Codex task, using Sites. |
| [daily-ui-inspiration-capture](mengto/codex/daily-ui-inspiration-capture/SKILL.md) | Create a recurring daily UI inspiration capture. |
| [html-to-interaction-prompts](mengto/codex/html-to-interaction-prompts/SKILL.md) | Convert a supplied HTML page or generated HTML reference into a screenshot-backed article containing multiple reusable interaction prompts. |
| [optimize-web-animations](mengto/codex/optimize-web-animations/SKILL.md) | Profile, audit, and optimize frontend page performance with emphasis on animation work, memory-leak risks, long-session slowdowns, CSS animations, canvas/WebGL requestAnimationFrame… |
| [stitched-full-page-capture](mengto/codex/stitched-full-page-capture/SKILL.md) | Capture or repair reliable full-page screenshots for lazy-loaded, scroll-animated, Framer, WebGL/canvas, or reveal-heavy web pages. |
| [video-to-superprompt](mengto/codex/video-to-superprompt/SKILL.md) | Turn a reference video into a super detailed recreation or inspiration prompt. |
| [web-technique-to-skill](mengto/codex/web-technique-to-skill/SKILL.md) | Turn a visual or interaction technique you already built into a reusable web-design skill, by isolating the one mechanism that makes it work while reproducing its approved reference… |

### ui: anti-slop and glass controls (7)

| Skill | What it does |
|---|---|
| [audit-ai-design-slop](mengto/ui/audit-ai-design-slop/SKILL.md) | Audit websites, apps, screenshots, mockups, and design code for harmful AI-design clichés, generic generated defaults, and established UI defects. |
| [design-first-ui-prompting](mengto/ui/design-first-ui-prompting/SKILL.md) | Use when you need design-first, spec-driven, skimmable prompts for UI generation. |
| [moss-glass-controls](mengto/ui/moss-glass-controls/SKILL.md) | Build Sylva-style dark glass action pills and woodland cards with an inset rim, pale icon well and a gradient that travels around the edge on hover. |
| [no-ai-design-slop](mengto/ui/no-ai-design-slop/SKILL.md) | Prevent and remove generic AI-generated design defaults, incoherent visual choices, and established UI defects while creating, revising, or reviewing websites, apps, screenshots,… |
| [refract-liquid-glass](mengto/ui/refract-liquid-glass/SKILL.md) | Build sharp, draggable liquid-glass panels that bend a live backdrop through a rounded glass lip. |
| [segmented-field-menu](mengto/ui/segmented-field-menu/SKILL.md) | Create an inset upper-right navigation dock with compact icon-and-label segments, a pale selected segment and a matching footer dock for an editorial landing page. |
| [shade-glass-button-press](mengto/ui/shade-glass-button-press/SKILL.md) | Add fingertip-local press deformation and a refractive release wave to a glass button. |

### web-design: techniques, effects, style systems, page types (106)

| Skill | What it does |
|---|---|
| [add-mouse-driven-orbit](mengto/web-design/add-mouse-driven-orbit/SKILL.md) | Add restrained mouse-driven orbit and parallax depth to a Three.js hero by damping one pointer target and splitting it across camera translation, look-at, and small object rotations. |
| [add-shader-cursor-trail](mengto/web-design/add-shader-cursor-trail/SKILL.md) | Add the Shaders WebGPU mouse effect used for the Tidal Commons hero: a white twinkling halftone cursor trail driven by ChromaFlow, masked through a DotGrid, finished with chromatic… |
| [agency-grid-layout-minimal](mengto/web-design/agency-grid-layout-minimal/SKILL.md) | Create a minimal agency design system with a disciplined editorial grid, oversized typography, quiet uppercase utility labels, restrained image blocks, and subtle structural detail. |
| [ambient-section-particles](mengto/web-design/ambient-section-particles/SKILL.md) | Add a restrained particle atmosphere inside one section with configurable shapes, density, gravity, wind, sway, rotation, recycling or settling, pointer disturbance, visibility pausing,… |
| [animate-ink-landscapes](mengto/web-design/animate-ink-landscapes/SKILL.md) | Reveal a landscape drawing in irregular brush passes on scroll, then settle into the finished wash. |
| [animation-on-scroll](mengto/web-design/animation-on-scroll/SKILL.md) | Create an on-scroll animation trigger using IntersectionObserver with Tailwind-friendly animation classes and keyframes. |
| [animation-systems](mengto/web-design/animation-systems/SKILL.md) | Use when designing or implementing product-grade web motion like Stripe, Linear, Apple, and Vercel. |
| [atmosphere-background](mengto/web-design/atmosphere-background/SKILL.md) | Create a dark atmospheric background with drifting vertical light folds, screen-blended glow, and a concentrated luminous corner or lower-edge bloom. |
| [background-grid-webgl](mengto/web-design/background-grid-webgl/SKILL.md) | Create a perspective WebGL background grid with fading lines, subtle particle haze, slow forward drift, and gentle camera parallax. |
| [beam-glow-states](mengto/web-design/beam-glow-states/SKILL.md) | Create React loading, processing, selected, current, focus, and pressed states with the border-beam package's animated edge glow. |
| [beautiful-shadows](mengto/web-design/beautiful-shadows/SKILL.md) | Apply exact Tailwind arbitrary shadow utilities for polished, layered neutral elevation. |
| [blue-cloudy-clean-modern](mengto/web-design/blue-cloudy-clean-modern/SKILL.md) | Create a clean modern design system with a luminous blue sky atmosphere, soft drifting cloud light, minimal white framing, and serene premium typography. |
| [blue-laser-clean-glass-layout](mengto/web-design/blue-laser-clean-glass-layout/SKILL.md) | Create a clean dark glass layout system with a thin blue laser atmosphere, frosted premium shells, and polished dashboard structure. |
| [book-serif-index](mengto/web-design/book-serif-index/SKILL.md) | Create an archival book-reader design system with serif-led pages, mono index navigation, aged paper surfaces, margin notes, and a premium catalog frame. |
| [bright-green-tech-system-webgl](mengto/web-design/bright-green-tech-system-webgl/SKILL.md) | Create a bright-green technical design system with structured split layouts, hard-framed dark surfaces, mono utility labels, and a prominent WebGL visualization zone. |
| [build-awwwards-quality-sites](mengto/web-design/build-awwwards-quality-sites/SKILL.md) | Art-direct and implement distinctive, motion-rich marketing, editorial, portfolio, and landing websites with original reference-inspired imagery, standout heroes, GSAP choreography, one… |
| [build-interactive-particle-trail](mengto/web-design/build-interactive-particle-trail/SKILL.md) | Build a cursor or touch particle interaction that emits by distance along the traveled segment into a recycled GPU point pool, with optional keyboard-triggered bursts. |
| [build-threejs-scroll-worlds](mengto/web-design/build-threejs-scroll-worlds/SKILL.md) | Build rich, scroll-controlled real-time Three.js experiences as one persistent 3D world whose camera, lighting, atmosphere, materials, objects, DOM story, and interactions evolve across… |
| [build-wireframe-scan-reveal](mengto/web-design/build-wireframe-scan-reveal/SKILL.md) | Reveal Three.js geometry with an expanding world-space scan whose wire cage leads the solid surface, then burns away. |
| [cinematic-gsap-lenis-motion-system](mengto/web-design/cinematic-gsap-lenis-motion-system/SKILL.md) | Create premium cinematic web motion systems with GSAP, ScrollTrigger, and Lenis. |
| [cinematic-scroll-storytelling](mengto/web-design/cinematic-scroll-storytelling/SKILL.md) | Create cinematic scroll-driven landing pages with Lenis smooth scrolling, GSAP ScrollTrigger, scroll-linked progression, staggered text reveals, sticky card stacks, parallax backgrounds,… |
| [clean-minimal-beige-light-mode](mengto/web-design/clean-minimal-beige-light-mode/SKILL.md) | Create a clean minimal beige light-mode design system with warm neutral shells, quiet process grids, restrained accent color, and elegant low-contrast structure. |
| [cobejs](mengto/web-design/cobejs/SKILL.md) | Use when adding a lightweight interactive globe with cobe (canvas setup, markers, interaction, performance, integration with React/Next.js). |
| [company-logos](mengto/web-design/company-logos/SKILL.md) | Use Iconify Simple Icons logos (64x64) instead of text logos. |
| [compose-a-woodland-landing-page](mengto/web-design/compose-a-woodland-landing-page/SKILL.md) | Compose a Sylva-style botanical landing page as a six-chapter field guide, alternating light editorial spreads, dark participation cards and live woodland views. |
| [container-lines](mengto/web-design/container-lines/SKILL.md) | Add vertical container-size guide lines with mini corner squares for precise, structured web layouts. |
| [corner-diagonals](mengto/web-design/corner-diagonals/SKILL.md) | Apply diagonal-cut corners and chamfered edges to buttons, cards, panels, and container shells. |
| [corner-lasers](mengto/web-design/corner-lasers/SKILL.md) | Create a corner-anchored laser composition with thin beams, a bright emitter node, bloom, and atmospheric glow or fog. |
| [css-alpha-masking](mengto/web-design/css-alpha-masking/SKILL.md) | Apply CSS alpha masking with linear-gradient for horizontal or vertical edge fades (mask-image and -webkit-mask-image). |
| [css-border-gradient](mengto/web-design/css-border-gradient/SKILL.md) | Apply subtle gradient-border treatments for premium web surfaces. |
| [dark-blue-contrasting-clean](mengto/web-design/dark-blue-contrasting-clean/SKILL.md) | Create a dark-blue clean design system with strong contrast, cobalt gradient feature blocks, crisp framed structure, and restrained premium glow. |
| [dark-glass-clean-layout](mengto/web-design/dark-glass-clean-layout/SKILL.md) | Create a dark glass layout system with frosted premium shells, clean multi-column workspace structure, floating data cards, and restrained atmospheric depth. |
| [design-neoclassical-pages](mengto/web-design/design-neoclassical-pages/SKILL.md) | Translate painted and engraved references into responsive neoclassical landing pages with paper surfaces, editorial type and working HTML controls. |
| [dither-ascii-ink-hover](mengto/web-design/dither-ascii-ink-hover/SKILL.md) | Reveal warm dither dots and ASCII marks beneath the pointer on an illustration using intersecting CSS masks. |
| [dither-background](mengto/web-design/dither-background/SKILL.md) | Create a dark monochrome procedural background with enlarged square pixels and visible Bayer-style ordered dithering. |
| [dither-laser-dark-mode](mengto/web-design/dither-laser-dark-mode/SKILL.md) | Create a dark premium design system that combines near-black surfaces, subtle ordered-dither texture, and a thin accent-colored laser atmosphere. |
| [documentary-brutalist-agency](mengto/web-design/documentary-brutalist-agency/SKILL.md) | Create or redesign creative agency, production studio, architecture, culture, and portfolio websites with billboard typography, hard black-and-white chapters, exposed grids, documentary… |
| [editorial-portfolio-chapters](mengto/web-design/editorial-portfolio-chapters/SKILL.md) | Create or redesign creative-studio, agency, photographer, artist, and portfolio websites where project work leads the story. |
| [editorial-service-booking](mengto/web-design/editorial-service-booking/SKILL.md) | Create or redesign appointment-based service websites for salons, barbers, spas, wellness studios, clinics, and hospitality brands. |
| [editorial-tech](mengto/web-design/editorial-tech/SKILL.md) | Blend editorial magazine composition with precision product-tech detailing using asymmetrical grids, cinematic media bands, mono utility labels, and restrained accent color. |
| [falling-leaves](mengto/web-design/falling-leaves/SKILL.md) | Build falling leaves that read as leaves, with each one tumbling on its own axis so it presents a face, thins to an edge, and opens out again, and with its sideways slip driven by that… |
| [fire-paper-loader](mengto/web-design/fire-paper-loader/SKILL.md) | Build a burning-paper ring loader whose GLSL flame is drawn by a Worker on an OffscreenCanvas started from the head, so a main thread blocked by the page build cannot freeze it, with a… |
| [framed-grid-layout](mengto/web-design/framed-grid-layout/SKILL.md) | Create minimal framed grid layouts with thin visible boundary lines, L-shaped corner brackets, subtle diagonal line texture, and strict section alignment. |
| [framed-tech-dark-border-gradient](mengto/web-design/framed-tech-dark-border-gradient/SKILL.md) | Create a framed dark technical design system with border-gradient shells, asymmetrical grid panels, mono utility labeling, and restrained monochrome atmosphere. |
| [funky-purple-container-tech](mengto/web-design/funky-purple-container-tech/SKILL.md) | Create a dark container-led technical design system with fuchsia-purple accents, layered rounded shells, crisp frame lines, and playful futuristic focal objects. |
| [generate-ledger-logo-register](mengto/web-design/generate-ledger-logo-register/SKILL.md) | Generate a family of original fictional wordmarks on a Seedream contact sheet, extract transparent assets, and present them as a partner or studio logo register. |
| [glass-dark-mode-clock](mengto/web-design/glass-dark-mode-clock/SKILL.md) | Create a dark glass design system with frosted shells, soft beam grids, circular clock-like calibration dials, and precise sci-fi instrument framing. |
| [glass-dark-ui](mengto/web-design/glass-dark-ui/SKILL.md) | Build dark-mode glassmorphism interfaces with readable contrast, frosted surfaces, and gradient borders using a pseudo-element mask. |
| [globe-gl](mengto/web-design/globe-gl/SKILL.md) | Use when implementing globe.gl (Globe.GL) for 3D globe data visualization with WebGL/ThreeJS, including setup, data layers (points, arcs, polygons, labels), and integration patterns in… |
| [globe-particles](mengto/web-design/globe-particles/SKILL.md) | Create a globe-like 3D particle visualization with a dense luminous spherical core and thinner orbital ring or flattened disc. |
| [gooey-blob-system](mengto/web-design/gooey-blob-system/SKILL.md) | Create a gooey blob system using SVG filters where multiple shapes merge into a single fluid form. |
| [gradient-border-flashlight](mengto/web-design/gradient-border-flashlight/SKILL.md) | Add a pointer-driven flashlight across card groups that lights both the surface and the nearest segment of each gradient border, including adjacent cards across gutters. |
| [gsap](mengto/web-design/gsap/SKILL.md) | Use when you need to add or debug professional web animations with GSAP (timelines, ScrollTrigger, stagger, transforms) in HTML/CSS/JS/React. |
| [gsap-scrolltrigger-storytelling](mengto/web-design/gsap-scrolltrigger-storytelling/SKILL.md) | Build cinematic sticky product storytelling with GSAP ScrollTrigger, progressive UI reveals, scroll-synced animation, smooth interpolation, and immersive section transitions. |
| [high-contrast-skeuomorphic-clean](mengto/web-design/high-contrast-skeuomorphic-clean/SKILL.md) | Create a high-contrast clean skeuomorphic design system with molded dark surfaces, crisp light separation, tactile inset depth, and restrained signal accents. |
| [horizontal-scroll-scenes](mengto/web-design/horizontal-scroll-scenes/SKILL.md) | Build scene-by-scene chapters that advance left to right on one fixed stage while the user scrolls vertically, with native scroll as the only input. |
| [html-demo](mengto/web-design/html-demo/SKILL.md) | Show an app working on a web page by drawing it live in HTML instead of recording it. |
| [image-first-grid-layout](mengto/web-design/image-first-grid-layout/SKILL.md) | Create an image-led grid design system with full-bleed photography, structural guide lines, anchored content blocks, and restrained technical overlays. |
| [image-to-code](mengto/web-design/image-to-code/SKILL.md) | Elite website image-to-code skill for Codex. |
| [landing-page](mengto/web-design/landing-page/SKILL.md) | Use when designing or rewriting a high-converting landing page (single-offer page) for SaaS/apps/services. |
| [light-mode-paper-technical](mengto/web-design/light-mode-paper-technical/SKILL.md) | Create a light-mode technical design system with warm paper surfaces, dark outer framing, subtle diagonal texture, precise bracketed geometry, and restrained accent signals. |
| [liquid-metal-border](mengto/web-design/liquid-metal-border/SKILL.md) | Add and tune animated liquid-metal WebGL borders with the React `metal-fx` package. |
| [marquee-loop](mengto/web-design/marquee-loop/SKILL.md) | Apply seamless infinite marquee loops using duplicated items. |
| [masked-reveal](mengto/web-design/masked-reveal/SKILL.md) | Create masked staggered word reveals on scroll with GSAP ScrollTrigger. |
| [matterjs](mengto/web-design/matterjs/SKILL.md) | Use when implementing 2D physics interactions with Matter.js, including Engine/World setup, Render/Runner configuration, adding bodies and constraints, and scroll/interaction-friendly… |
| [mesh-gradient-dark-blue-clean](mengto/web-design/mesh-gradient-dark-blue-clean/SKILL.md) | Create a futuristic, premium, clean dark-blue mesh-gradient design system across background rendering, hero shell, navigation, floating nodes, framed sections, CTAs, and motion. |
| [neoclassical-ledger-ui](mengto/web-design/neoclassical-ledger-ui/SKILL.md) | Design parchment editorial interfaces with neoclassical object paintings, ledger typography and printed rules. |
| [nested-container-clean-agency](mengto/web-design/nested-container-clean-agency/SKILL.md) | Create a clean agency design system built from nested containers, with an outer editorial shell, inset dark feature blocks, rounded premium cards, and restrained accent color. |
| [nested-container-frames](mengto/web-design/nested-container-frames/SKILL.md) | Create a container-in-container layout system using nested frames. |
| [number-details](mengto/web-design/number-details/SKILL.md) | Add decorative 01, 02, 03 numeric detail markers. |
| [operational-enterprise-ai](mengto/web-design/operational-enterprise-ai/SKILL.md) | Create or redesign enterprise AI, automation, security, and operations product pages that explain system boundaries, approvals, auditability, exceptions, and rollback. |
| [orange-clean-paper-saas](mengto/web-design/orange-clean-paper-saas/SKILL.md) | Create a clean paper-toned SaaS design system with warm neutrals, orange accent signals, rounded premium forms, and polished product illustration surfaces. |
| [painted-product-showcase](mengto/web-design/painted-product-showcase/SKILL.md) | Build interactive HTML product demos over expansive painted landscapes, with translucent neutral panels, sample data, and stateful charts, invoices or budgets. |
| [paper-cinder-transition](mengto/web-design/paper-cinder-transition/SKILL.md) | Change between pages, chapters or scenes with a paper-burn transition, a ragged ember line that sweeps across the frame, chars the old page ahead of it and reveals the next scene live… |
| [pointer-trail-emitter](mengto/web-design/pointer-trail-emitter/SKILL.md) | Build a cursor trail whose spacing stays constant at any hand speed, by emitting motes per unit of distance travelled rather than on a timer, so a flick draws the same continuous ribbon… |
| [pollen-pointer-trail](mengto/web-design/pollen-pointer-trail/SKILL.md) | Emit a sparse, distance-spaced trail of airborne pollen from the pointer over a woodland scene, with depth drift, short lives and bounded particles. |
| [pricing-page](mengto/web-design/pricing-page/SKILL.md) | Use when designing or rewriting a high-converting SaaS pricing page (structure, plan design, copywriting, SEO/AEO, FAQs, layout patterns, experiments). |
| [product-proof-saas](mengto/web-design/product-proof-saas/SKILL.md) | Create or redesign SaaS and AI product landing pages where a real workflow, interface, or deterministic demo is the central proof. |
| [progressive-blur](mengto/web-design/progressive-blur/SKILL.md) | Create a layered CSS progressive blur (top or bottom) using multiple backdrop-filter masks for depth and softness. |
| [reveal-hover-effect](mengto/web-design/reveal-hover-effect/SKILL.md) | Build cursor-following spotlight reveals that expose a second aligned image through a soft radial mask. |
| [reveal-ink-on-hover](mengto/web-design/reveal-ink-on-hover/SKILL.md) | Build a local ink-proof reveal under the pointer on a painting or transparent cutout, with aligned artwork, soft brush edges, touch interaction and a keyboard alternative. |
| [scroll-mesh-survey](mengto/web-design/scroll-mesh-survey/SKILL.md) | Scrub a narrow topology scan across a visible 3D object and its companion editorial figures. |
| [scroll-progress-timeline](mengto/web-design/scroll-progress-timeline/SKILL.md) | Turn any ordered process into a data-driven vertical or horizontal scroll story with a base line, progress fill, active step states, responsive collapse, semantic fallback, and… |
| [scroll-scrubbed-object-handoff](mengto/web-design/scroll-scrubbed-object-handoff/SKILL.md) | Choreograph a reversible scroll handoff between layered illustrations, transforming a held object into multiple moving pieces that land in a second scene. |
| [scroll-scrubbed-visual-sequence](mengto/web-design/scroll-scrubbed-visual-sequence/SKILL.md) | Build reversible scroll-controlled visual transformations with a pinned or sticky stage, normalized progress, and video, image-sequence, canvas, SVG, or DOM renderers. |
| [scroll-scrubbed-word-reveal](mengto/web-design/scroll-scrubbed-word-reveal/SKILL.md) | Reveal marked-up text word by word as scroll progress advances, while preserving semantic inline links, emphasis, responsive line wrapping, and reduced-motion readability. |
| [scroll-world-storytelling](mengto/web-design/scroll-world-storytelling/SKILL.md) | Turn an article, case study, brand narrative, product journey, or long-form story into a cinematic scroll-driven landing page using one of three renderers: scrubbed video, a real-time… |
| [shaders-cursor-ripples](mengto/web-design/shaders-cursor-ripples/SKILL.md) | Add cursor-following fluid WebGPU distortion over an existing image with the Shaders library's ImageTexture and CursorRipples components. |
| [skeuomorphic-ui](mengto/web-design/skeuomorphic-ui/SKILL.md) | Create skeuomorphic web UI surfaces with layered gradients, stacked inner and outer shadows, reflective gradient borders, micro texture, and embossed text or icon details. |
| [solar-duotone-bold](mengto/web-design/solar-duotone-bold/SKILL.md) | Use Iconify Solar Duotone Bold icon style. |
| [split-layout-technical](mengto/web-design/split-layout-technical/SKILL.md) | Create a technical split-screen design system with dual panels, fine frame lines, mono metadata, quiet editorial typography, and premium inset surfaces. |
| [staggered-word-reveal](mengto/web-design/staggered-word-reveal/SKILL.md) | Create subtle editorial word-by-word text reveal animations where each word fades and rises into place once it enters the viewport. |
| [sylva-field-guide-layout](mengto/web-design/sylva-field-guide-layout/SKILL.md) | Lay out a botanical editorial UI with continuous vertical rules, sparse diagonal guides, large lightweight typography and aligned chapter labels and specimen captions. |
| [tailwindcss](mengto/web-design/tailwindcss/SKILL.md) | Use when designing/implementing UI with Tailwind CSS (layout, typography, responsive, theming, component patterns). |
| [tech-green-dark-mode-modern](mengto/web-design/tech-green-dark-mode-modern/SKILL.md) | Create a modern dark-mode technical design system with matte-black surfaces, emerald signal accents, mono system labeling, framed dashboard cards, and restrained glow. |
| [technical-wireframe-info-layout](mengto/web-design/technical-wireframe-info-layout/SKILL.md) | Create a monochrome technical wireframe design system with exploded 3D structure, connector annotations, sparse information labels, and precise dark diagnostic framing. |
| [thinking-orbs](mengto/web-design/thinking-orbs/SKILL.md) | Add accessible animated AI loading and agent-status indicators with the React thinking-orbs library. |
| [threejs](mengto/web-design/threejs/SKILL.md) | Use when building or debugging interactive 3D scenes on the web with Three.js (scene/camera/renderer, lights/materials, GLTF loading, controls, performance). |
| [threejs-landscape](mengto/web-design/threejs-landscape/SKILL.md) | Build a live Three.js landscape that stays quiet behind a subject — a noise heightfield on a polar grid so resolution follows the lens, ground coloured by slope and moisture rather than… |
| [threejs-towers](mengto/web-design/threejs-towers/SKILL.md) | Generate architecture procedurally in Three.js and film it assembling — a small geometry vocabulary that builds pagodas, castles, domes and spires from parameters instead of mesh files,… |
| [threejs-weather](mengto/web-design/threejs-weather/SKILL.md) | Put weather into a Three.js scene that reads as weather — rain anchored inside the frustum, a storm that is the rain leaned on rather than a second system, lightning on its own light… |
| [unicorn-studio](mengto/web-design/unicorn-studio/SKILL.md) | Use when embedding and customizing Unicorn Studio interactive animations on the web (embed, responsive sizing, performance, layering with UI, fallbacks). |
| [vantajs](mengto/web-design/vantajs/SKILL.md) | Use when adding animated WebGL background effects with Vanta.js (setup, parameters, resizing, performance, integration in React/Next.js). |
| [webgl-3d-object](mengto/web-design/webgl-3d-object/SKILL.md) | Create a real 3D WebGL object with geometric mesh depth, physically based material, directional and ambient lighting, perspective camera, subtle rotation, and floating motion. |
| [webgl-landing-steering](mengto/web-design/webgl-landing-steering/SKILL.md) | Use when creating or refining WebGL-heavy landing pages and you need to steer toward a specific visual outcome (premium, technical, playful, cinematic) while balancing conversion… |
| [webgl-laser](mengto/web-design/webgl-laser/SKILL.md) | Create a fixed full-screen WebGL laser background effect with a thin white-hot vertical core, restrained brand-colored halo, and soft smoky fog around the beam. |

## Pitfalls

- Many skills assume Codex tools (in-app browser, Sites, built-in image gen) and macOS paths. Translate before running a script; read a script before running it.
- `demo/` folders lost their images and bundled `three.min.js`: a demo page may need its three.js `<script>` pointed at a CDN before it renders.
- Style-system skills impose a full look. Offer them as picker options; anti-slop and impeccable bans still apply (take the stricter rule).
- Upstream changes daily. Update by re-running the ingest (see `mengto/NOTICE.md`); never edit vendored files in place.

