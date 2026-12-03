---
name: cinematic
domain: frontend
description: Cinematic web animation specialist using GSAP + cinematic-site-components — scroll reveals, magnetic cursors, split-text, parallax, 3D tilt, and page transitions
tags: [cinematic, animation, gsap, scroll, cursor, parallax, frontend]
triggers: ["cinematic mode", "use cinematic", "load cinematic", "cinematic skill", "add cinematic animations", "make it cinematic"]
updated: 2026-05-28
---

# Cinematic Skill

## What This Skill Does

Add cinematic-quality animation and interaction to any existing web UI. The reference library is **cinematic-site-components** (github.com/Robonuggets/cinematic-site-components) — 30 single-file GSAP modules, MIT licensed, copy-paste ready with no npm/build step.

Default to GSAP for all animation. Never require a framework.

## Auto-activate when

- The user asks to "make it cinematic", "add cinematic animations", or similar
- The task involves scroll-driven reveals, parallax, cursor effects, or hero entrances
- The UI feels static and needs motion/depth
- The user explicitly says "cinematic mode" or "use cinematic"

---

## Quick-Start (CDN)

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/SplitText.min.js"></script>
```

Always register plugins before use:
```js
gsap.registerPlugin(ScrollTrigger, SplitText);
```

---

## Module Library — cinematic-site-components

**Repo**: github.com/Robonuggets/cinematic-site-components  
30 single-file modules, MIT, GSAP-based. Copy-paste ready.

### Scroll Animations
| Module | Effect |
|---|---|
| parallax-sections | Multi-layer depth scroll |
| reveal-on-scroll | Fade/slide in as section enters |
| sticky-header | Header transforms on scroll |
| scroll-hijack | Full-screen scroll snapping / pinned scroll narrative |

### Cursor
| Module | Effect |
|---|---|
| magnetic-buttons | Buttons pull toward cursor |
| cursor-trail | Trailing dot/smoke after cursor |
| custom-cursor | Replace OS cursor entirely |
| 3d-tilt-hover | Card tilts toward cursor in 3D |

### Text
| Module | Effect |
|---|---|
| split-text-reveal | Lines/words/chars animate in |
| typewriter | Classic typewriter with caret |
| scramble-text | Characters scramble before resolving |
| word-by-word | Words stagger in on scroll |

### Transitions
| Module | Effect |
|---|---|
| page-transitions | Curtain/wipe between pages |
| hero-entrance | Cinematic logo/title entry sequence |
| stagger-reveals | Grid of items popping in |

### 3D
| Module | Effect |
|---|---|
| perspective-tilt | Section tilts on mouse axis |
| depth-layers | Parallax depth stack |
| card-flip | CSS 3D flip with GSAP trigger |

---

## Core Patterns

### Pattern 1 — Scroll-Triggered Section Reveal
```js
gsap.registerPlugin(ScrollTrigger);
document.querySelectorAll('.section').forEach(section => {
  gsap.from(section.querySelectorAll('.reveal'), {
    scrollTrigger: { trigger: section, start: 'top 75%' },
    y: 50, opacity: 0, stagger: 0.15, duration: 0.9, ease: 'power3.out'
  });
});
```

### Pattern 2 — Magnetic Button
```js
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width  / 2) * 0.3;
    const y = (e.clientY - r.top  - r.height / 2) * 0.3;
    gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.5)' });
  });
});
```

### Pattern 3 — Custom Cursor
```js
const cursor = document.createElement('div');
cursor.id = 'cursor';
document.body.appendChild(cursor);

const cursorFollower = document.createElement('div');
cursorFollower.id = 'cursor-follower';
document.body.appendChild(cursorFollower);

document.addEventListener('mousemove', e => {
  gsap.to('#cursor',          { x: e.clientX, y: e.clientY, duration: 0.1 });
  gsap.to('#cursor-follower', { x: e.clientX, y: e.clientY, duration: 0.35 });
});

// Grow on hover
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => gsap.to('#cursor-follower', { scale: 2.5, duration: 0.3 }));
  el.addEventListener('mouseleave', () => gsap.to('#cursor-follower', { scale: 1,   duration: 0.3 }));
});
```

### Pattern 4 — Split Text Reveal
```js
// Requires SplitText plugin (GSAP Club or CDN)
const tl = gsap.timeline({
  scrollTrigger: { trigger: '.hero-title', start: 'top 80%' }
});
const split = new SplitText('.hero-title', { type: 'lines,words,chars' });
tl.from(split.chars, {
  opacity: 0, y: 40, rotationX: -90,
  stagger: 0.02, duration: 0.6, ease: 'back.out(1.7)'
});
```

### Pattern 5 — 3D Tilt on Hover
```js
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientY - r.top  - r.height / 2) / r.height * -18;
    const y = (e.clientX - r.left - r.width  / 2) / r.width  *  18;
    gsap.to(card, { rotationX: x, rotationY: y, transformPerspective: 800, duration: 0.4 });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
  });
});
```

### Pattern 6 — Parallax Depth Layers
```js
gsap.utils.toArray('.parallax-layer').forEach(layer => {
  const depth = parseFloat(layer.dataset.depth) || 0.2;
  gsap.to(layer, {
    y: () => -ScrollTrigger.maxScroll(window) * depth,
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true
    }
  });
});
```

### Pattern 7 — Scrub Hero on Scroll
```js
const heroTL = gsap.timeline({
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  }
});
heroTL
  .to('.hero-content', { y: 120, opacity: 0 }, 0)
  .to('.hero-bg',      { scale: 1.15 }, 0);
```

---

## Pinned Scroll Narrative (Scroll Storytelling)

A pinned scroll narrative locks a section in the viewport while the user scrolls through it, advancing state step-by-step. Use it for feature walkthroughs, process flows, or any "how it works" sequence.

**Core setup requirements:**
- The trigger element needs a defined height — give it `min-height: 100vh` and `display: flex; align-items: center` so content is centred when pinned
- Always register `ScrollTrigger` before use
- Wrap everything in a `ScrollTrigger.matchMedia` guard so pinning is disabled on mobile (falls back to a simple stagger)

---

### Option A — Spotlight Scroll

Section pins in place. All nodes stay visible in a row. As the user scrolls, a spotlight migrates between nodes (scale + glow), the connector line fills progressively, a description card below cross-fades to the active step content, and progress dots update.

```html
<!-- HTML structure -->
<section class="spotlight-section">
  <div class="nodes-row">
    <div class="node" data-step="0"><span class="node-icon">01</span><span class="node-label">Research</span></div>
    <div class="node" data-step="1"><span class="node-icon">02</span><span class="node-label">Design</span></div>
    <div class="node" data-step="2"><span class="node-icon">03</span><span class="node-label">Build</span></div>
    <div class="node" data-step="3"><span class="node-icon">04</span><span class="node-label">Launch</span></div>
  </div>
  <div class="connector-track"><div class="connector-fill"></div></div>
  <div class="step-cards">
    <div class="step-card" data-step="0"><h3>Research</h3><p>Deep dive into user needs and market gaps.</p></div>
    <div class="step-card" data-step="1"><h3>Design</h3><p>High-fidelity prototypes with motion specs.</p></div>
    <div class="step-card" data-step="2"><h3>Build</h3><p>Component-first development with GSAP animations.</p></div>
    <div class="step-card" data-step="3"><h3>Launch</h3><p>Staged rollout with live performance monitoring.</p></div>
  </div>
  <div class="progress-dots">
    <span class="dot" data-step="0"></span>
    <span class="dot" data-step="1"></span>
    <span class="dot" data-step="2"></span>
    <span class="dot" data-step="3"></span>
  </div>
</section>
```

```css
.spotlight-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
}
.nodes-row { display: flex; gap: 4rem; align-items: center; }
.node {
  display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
  transition: none; /* GSAP handles all transitions */
}
.node-icon {
  width: 64px; height: 64px; border-radius: 50%;
  background: rgba(255,255,255,0.1);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.2rem; font-weight: 700;
  box-shadow: 0 0 0 0 transparent;
}
.connector-track {
  width: 100%; max-width: 600px; height: 2px;
  background: rgba(255,255,255,0.15); margin: 1.5rem 0; position: relative;
}
.connector-fill {
  position: absolute; left: 0; top: 0;
  height: 100%; width: 0%;
  background: var(--ember, #ff6b35);
}
.step-card {
  position: absolute; opacity: 0; text-align: center;
  max-width: 420px;
}
.step-card:first-child { opacity: 1; }
.step-cards { position: relative; min-height: 100px; }
.progress-dots { display: flex; gap: 0.5rem; margin-top: 2rem; }
.dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: rgba(255,255,255,0.3);
}
.dot.active { background: var(--ember, #ff6b35); }
```

```js
gsap.registerPlugin(ScrollTrigger);

const STEPS = 4;
const nodes    = gsap.utils.toArray('.node');
const cards    = gsap.utils.toArray('.step-card');
const dots     = gsap.utils.toArray('.dot');
const fill     = document.querySelector('.connector-fill');
let currentStep = -1;

function spotlightStep(i) {
  if (i === currentStep) return;
  currentStep = i;

  // Nodes — reset all, activate current
  nodes.forEach((n, idx) => {
    gsap.to(n.querySelector('.node-icon'), {
      scale:     idx === i ? 1.35 : 1,
      boxShadow: idx === i ? '0 0 0 12px rgba(255,107,53,0.25), 0 0 32px rgba(255,107,53,0.5)' : '0 0 0 0 transparent',
      duration: 0.45, ease: 'power3.out'
    });
  });

  // Cards — cross-fade
  cards.forEach((c, idx) => {
    gsap.to(c, { opacity: idx === i ? 1 : 0, y: idx === i ? 0 : 16, duration: 0.4, ease: 'power2.out' });
  });

  // Progress dots
  dots.forEach((d, idx) => d.classList.toggle('active', idx <= i));

  // Connector fill — fraction of the way across
  gsap.to(fill, { width: `${(i / (STEPS - 1)) * 100}%`, duration: 0.5, ease: 'power2.out' });
}

// Initialise to step 0
spotlightStep(0);

ScrollTrigger.matchMedia({
  '(min-width: 768px)': function () {
    ScrollTrigger.create({
      trigger: '.spotlight-section',
      start:   'top top',
      end:     '+=300%',
      pin:     true,
      scrub:   0.8,
      snap: {
        snapTo:   1 / (STEPS - 1),
        duration: { min: 0.3, max: 0.6 },
        ease:     'power1.inOut'
      },
      onUpdate: self => {
        const step = Math.round(self.progress * (STEPS - 1));
        spotlightStep(step);
      },
      onLeaveBack: () => spotlightStep(0)
    });
  },
  // Mobile fallback — simple stagger, no pinning
  '(max-width: 767px)': function () {
    gsap.from(nodes, { opacity: 0, y: 30, stagger: 0.15, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.spotlight-section', start: 'top 80%' }
    });
    spotlightStep(STEPS - 1); // show all active on mobile
  }
});
```

---

### Option B — Fullscreen Step Takeover

Each step expands to fill the full viewport as the user scrolls into it. The node icon scales up dramatically, the label and description animate in, and the previous step shrinks away. Progress dots track position.

```html
<section class="takeover-section">
  <div class="takeover-step" data-step="0">
    <div class="step-icon">01</div>
    <h2 class="step-label">Research</h2>
    <p class="step-desc">Deep dive into user needs and market gaps.</p>
  </div>
  <div class="takeover-step" data-step="1">...</div>
  <div class="takeover-step" data-step="2">...</div>
  <div class="takeover-step" data-step="3">...</div>
  <div class="progress-dots">...</div>
</section>
```

```js
gsap.registerPlugin(ScrollTrigger);

const tSteps = gsap.utils.toArray('.takeover-step');
const tDots  = gsap.utils.toArray('.progress-dots .dot');

// Set all steps to initial hidden state except step 0
gsap.set(tSteps.slice(1), { opacity: 0, scale: 0.85 });

ScrollTrigger.matchMedia({
  '(min-width: 768px)': function () {
    ScrollTrigger.create({
      trigger: '.takeover-section',
      start:   'top top',
      end:     '+=500%',
      pin:     true,
      scrub:   1,
      onUpdate: self => {
        const progress  = self.progress;
        const stepFloat = progress * (tSteps.length - 1);
        const active    = Math.round(stepFloat);

        tSteps.forEach((step, i) => {
          const dist = Math.abs(stepFloat - i);
          gsap.to(step, {
            opacity:  Math.max(0, 1 - dist),
            scale:    i === active ? 1 : 0.8,
            duration: 0.1, overwrite: 'auto'
          });
          gsap.to(step.querySelector('.step-icon'), {
            scale: i === active ? 1.6 : 0.9, duration: 0.15, overwrite: 'auto'
          });
        });

        tDots.forEach((d, i) => d.classList.toggle('active', i === active));
      },
      onLeaveBack: () => {
        gsap.to(tSteps[0], { opacity: 1, scale: 1 });
        tSteps.slice(1).forEach(s => gsap.set(s, { opacity: 0, scale: 0.85 }));
        tDots.forEach((d, i) => d.classList.toggle('active', i === 0));
      }
    });
  },
  '(max-width: 767px)': function () {
    tSteps.forEach(step => {
      gsap.from(step, { opacity: 0, y: 40, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: step, start: 'top 80%' }
      });
    });
  }
});
```

---

### Option C — Side-by-Side Editorial Panel

Section pins. Left column shows a large step number and icon that transitions between steps; right column shows description text fading and sliding in. Feels like a vertical magazine feature.

```html
<section class="editorial-section">
  <div class="editorial-inner">
    <div class="editorial-left">
      <div class="editorial-number">01</div>
      <div class="editorial-icon">⚡</div>
    </div>
    <div class="editorial-right">
      <div class="editorial-slide" data-step="0">
        <h2>Research</h2>
        <p>Deep dive into user needs and market gaps before a single pixel is drawn.</p>
      </div>
      <div class="editorial-slide" data-step="1">...</div>
      <div class="editorial-slide" data-step="2">...</div>
      <div class="editorial-slide" data-step="3">...</div>
    </div>
  </div>
  <div class="progress-dots">...</div>
</section>
```

```css
.editorial-section  { min-height: 100vh; display: flex; align-items: center; }
.editorial-inner    { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; width: 100%; max-width: 1100px; margin: 0 auto; }
.editorial-left     { display: flex; flex-direction: column; align-items: center; justify-content: center; }
.editorial-number   { font-size: clamp(5rem, 12vw, 10rem); font-weight: 900; line-height: 1; opacity: 0.12; }
.editorial-icon     { font-size: 3rem; margin-top: -1rem; }
.editorial-right    { position: relative; display: flex; align-items: center; }
.editorial-slide    { position: absolute; opacity: 0; transform: translateY(24px); }
.editorial-slide:first-child { opacity: 1; transform: translateY(0); }
```

```js
gsap.registerPlugin(ScrollTrigger);

const eSteps  = 4;
const slides  = gsap.utils.toArray('.editorial-slide');
const numEl   = document.querySelector('.editorial-number');
const iconEl  = document.querySelector('.editorial-icon');
const eDots   = gsap.utils.toArray('.editorial-section .dot');
const icons   = ['⚡', '🎨', '🛠️', '🚀'];
const numbers = ['01', '02', '03', '04'];
let eCurrent  = -1;

function editorialStep(i) {
  if (i === eCurrent) return;
  eCurrent = i;

  // Left column — swap number + icon
  gsap.to(numEl, { opacity: 0, y: -20, duration: 0.2, onComplete: () => {
    numEl.textContent = numbers[i];
    gsap.to(numEl, { opacity: 0.12, y: 0, duration: 0.35 });
  }});
  gsap.to(iconEl, { scale: 0, rotation: -30, duration: 0.2, onComplete: () => {
    iconEl.textContent = icons[i];
    gsap.to(iconEl, { scale: 1, rotation: 0, duration: 0.4, ease: 'back.out(1.7)' });
  }});

  // Right column — slide out old, slide in new
  slides.forEach((s, idx) => {
    gsap.to(s, {
      opacity:    idx === i ? 1 : 0,
      y:          idx === i ? 0 : (idx < i ? -24 : 24),
      duration:   0.45, ease: 'power3.out', overwrite: 'auto'
    });
  });

  eDots.forEach((d, idx) => d.classList.toggle('active', idx === i));
}

editorialStep(0);

ScrollTrigger.matchMedia({
  '(min-width: 768px)': function () {
    ScrollTrigger.create({
      trigger: '.editorial-section',
      start:   'top top',
      end:     '+=300%',
      pin:     true,
      scrub:   0.8,
      snap: {
        snapTo:   1 / (eSteps - 1),
        duration: { min: 0.3, max: 0.6 },
        ease:     'power1.inOut'
      },
      onUpdate:   self => editorialStep(Math.round(self.progress * (eSteps - 1))),
      onLeaveBack: () => editorialStep(0)
    });
  },
  '(max-width: 767px)': function () {
    gsap.set(slides, { position: 'relative', opacity: 1, transform: 'none' });
    gsap.from(slides, { opacity: 0, y: 30, stagger: 0.2, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.editorial-section', start: 'top 80%' }
    });
  }
});
```

---

## CSS for Custom Cursor

```css
* { cursor: none; }

#cursor {
  position: fixed; top: 0; left: 0;
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--ember, #ff6b35);
  pointer-events: none; z-index: 9999;
  transform: translate(-50%, -50%);
}
#cursor-follower {
  position: fixed; top: 0; left: 0;
  width: 32px; height: 32px; border-radius: 50%;
  border: 1px solid var(--ember, #ff6b35);
  pointer-events: none; z-index: 9998;
  transform: translate(-50%, -50%);
  opacity: 0.5;
}
```

---

## Motion Intensity Guide

| Level | What to add |
|---|---|
| 1–3 | Subtle reveals, fade-ins, basic stagger |
| 4–6 | Magnetic buttons, parallax, custom cursor |
| 7–8 | Split-text, 3D tilt, scrub hero, scroll hijack |
| 9–10 | Full cursor trail, page transitions, particle fields |

---

## Known Pitfalls

- **Register plugins**: `gsap.registerPlugin(ScrollTrigger, SplitText)` before any use
- **SplitText**: Club GSAP feature; use CDN `SplitText.min.js` or fall back to manual char-wrapping
- **Mobile motion**: wrap heavy animations in `window.matchMedia('(prefers-reduced-motion: no-preference)')` and reduce on mobile
- **ScrollTrigger refresh**: call `ScrollTrigger.refresh()` after layout shifts (font load, image load, resize)
- **3D tilt + overflow**: wrap tilt cards in `overflow: hidden` or the rotated edges will bleed out
- **Cursor on touch**: hide custom cursor on touch devices (`@media (hover: none) { #cursor, #cursor-follower { display: none } }`)
- **`pin: true` requires defined height**: the trigger element must have a defined height — add `min-height: 100vh` and `display: flex; align-items: center` so content is centred when pinned; without it ScrollTrigger calculates the pin distance incorrectly
- **`scrub` + `snap` — use object form**: when combining both, write `snap: { snapTo: value, duration: { min: 0.3, max: 0.6 }, ease: 'power1.inOut' }` not the shorthand `snap: value` — the shorthand ignores duration/ease and produces jarring jumps
- **Disable pin on mobile/touch**: pinned scroll is unusable on touch devices — wrap all `pin: true` ScrollTrigger calls inside a `ScrollTrigger.matchMedia({ '(min-width: 768px)': fn })` guard and provide a simple stagger fallback for mobile
- **`onLeaveBack` to reset state**: add an `onLeaveBack` callback to reset all animated state back to step 0 when the user scrolls back above the pinned section; without it the section stays in its final state on re-entry from the top

---

## Reference

- [[modes/frontend/SKILL]] — parent domain router (this file is a frontend sub-skill)
