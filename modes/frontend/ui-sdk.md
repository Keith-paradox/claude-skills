---
name: ui-sdk
domain: frontend
description: Vercel Labs UI SDK — headless, unstyled interaction behaviors (keyboard nav, focus, selection, dismissal, popups, drag-and-drop, ARIA) for building custom interactive components from scratch, with an agent-drivable snapshot/act/query API.
source: https://github.com/vercel-labs/ui
license: Apache-2.0
updated: 2026-11-30
---

# Vercel Labs UI SDK

**Repo**: github.com/vercel-labs/ui (`@ui-sdk/core` + framework adapters) — 8.0k+ stars verified live, Apache-2.0, Vercel Labs. Public beta Nov 2026.

A different layer from everything else in [libraries.md](libraries.md). Those are **styled component registries** — copy a themed button/dialog/card into your repo. UI SDK is one level below: 50+ unstyled interaction **behaviors** (keyboard nav, focus management, selection, dismissal, popups/positioning, drag-and-drop, ARIA wiring) that you compose into *your own* custom interactive components, in React, Vue, Svelte, Solid, or plain Web Components.

## When to reach for it

- Building a genuinely custom interactive component (not a button/dialog/card variant) that needs correct keyboard/focus/ARIA behavior and no existing registry component fits.
- A component needs to be driven programmatically by an agent at runtime (not just built by one) — e.g. an in-app assistant that needs to operate your UI the same way a user would.
- **Not** for routine UI building — shadcn/ui, HeroUI, Magic UI etc. remain the default per [libraries.md](libraries.md)'s "Pick by job" table. Reach for UI SDK only when you're hand-rolling the interaction logic itself.

## Install

```bash
npm install @ui-sdk/core @ui-sdk/react   # or @ui-sdk/vue, @ui-sdk/svelte, @ui-sdk/solid
npx skills add vercel-labs/ui --skill ui-sdk   # agent skill: bundled Markdown docs
```

## Agent-drivable API

Distinct from a styled registry: ships a `createAgent` API with snapshot/act/query primitives, so an agent (not just a human developer) can inspect and drive a UI SDK component at runtime — e.g. snapshot current state, dispatch an action, query available actions. This is forward-looking infrastructure, not yet something this library's own agents need day-to-day; most frontend tasks still end at building the UI, not driving it live.

## Pitfalls

- It is headless by design — no visual output until you style it. Don't reach for it expecting a drop-in styled component; that's shadcn/ui or Magic UI's job.
- React 19+ required for the React adapter.
- Public beta (released this cycle): pin an exact version.

## Reference

- [[modes/frontend/libraries]] — where it sits relative to component registries
