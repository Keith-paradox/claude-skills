---
name: design-extract
domain: frontend
description: designlang (Manavarya09/design-extract) — Playwright CLI/MCP that extracts a full design system from any URL (DTCG tokens, Tailwind, shadcn theme, Figma vars, DESIGN.md), scores slop, and gates UI drift in CI.
source: https://github.com/Manavarya09/design-extract
license: MIT
updated: 2026-11-17
---

# designlang (design system from a URL)

About 5.1k stars, solo maintainer, very active, CodeQL and Dependabot enabled. **Installed 2026-11-17, pinned at 13.4.1**: global CLI (`designlang`), Playwright headless shell, and user-scope MCP `designlang` (`npx -y designlang@13.4.1 mcp`). Smoke-tested on example.com (DESIGN.md, tokens, motion and Figma variables written). Always **pin the version**: its plugin commands run unpinned `npx designlang`, which would pull whatever the single maintainer last published.

## Everything it does, and when to pick it

| Capability | Command(s) | Pick it when… |
|---|---|---|
| Extract a design system | `designlang <url>` → DTCG tokens, Tailwind v3/v4 config, shadcn theme, Figma variables, CSS vars, motion tokens, brand voice, React stubs, 19-section `DESIGN.md` | matching a client's or reference site's look; seeding impeccable's DESIGN.md |
| Whole-site crawl | consistency grade, dark mode, responsive, interactions, runtime motion | auditing a site's design consistency |
| **Slop score** | `slop` (0–100 genericness) | a numeric companion to the anti-slop review |
| **UI drift gate** | `verify-ui` (your localhost vs DESIGN.md at 3 widths; exits 1 on drift; GitHub Action) | keeping a built UI on-spec in CI |
| Brand book, grade, battle, remix (6 styles), theme-swap, DNA, pair | — | marketing brand books, design comparisons |
| Clone | Next.js starter from a site's system | fast prototypes in a reference style |
| Health | CSS health, WCAG fix pass | quick accessibility and CSS hygiene |
| Emitters | iOS, Android, **Flutter**, WordPress | carrying the same tokens into the Flutter app ([flutter.md](flutter.md)) |

**Cross-domain:** media (brand kit for videos, #1 over `raea brand`), marketing (brand book), research (competitor design intel).

## Install (when the user asks)

- CLI: `npm i -g designlang@13.4.1 && designlang install-browser`.
- MCP: `claude mcp add designlang -- npx -y designlang@13.4.1 mcp`.
- Plugin: `/plugin marketplace add Manavarya09/design-extract` → `/plugin install designlang@designlang` (then pin the npx calls).
- Node 20+. No key needed (`--smart` can use an LLM key).

## Pitfalls

- `--cookie-file` reads auth cookies for gated pages. Only use it on sites you're entitled to access.
- Extracting a design system is not permission to copy a brand. Use it for reference, matching your own client, or auditing.

