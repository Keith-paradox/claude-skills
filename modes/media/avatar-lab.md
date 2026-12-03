---
name: avatar-lab
domain: media
description: Bible Strong Avatar Lab: browser studio for procedural 2D SVG avatars with expressions and timeline animations, exported as SVG/PNG or a portable .avatar.json for React/vanilla JS.
source: https://github.com/smontlouis/bible-strong-avatar-lab
license: AGPL-3.0
updated: 2026-10-11
---

# Bible Strong Avatar Lab (procedural avatars)

**Repo**: github.com/smontlouis/bible-strong-avatar-lab (about 925 stars, AGPL-3.0).

A browser studio that builds a character from a **facial surface plus extra primitives** (3D-inspired geometry, rendered as SVG), with colors and eye settings. You define a neutral look, save reusable **expressions**, and compose **timeline animations** (loop / play-once / ping-pong, automatic blinking). It is useful for app mascots, onboarding characters, and avatar layers in videos. UI in EN/FR/zh-CN.

## Run

```bash
git clone https://github.com/smontlouis/bible-strong-avatar-lab.git && cd bible-strong-avatar-lab
pnpm install
pnpm dev            # → http://localhost:5173
```

Needs **Node 22.12+** and **pnpm 10.34**. Stack: React 19, strict TS, Vite 8, Motion, Tailwind 4, Vitest.

| Command | Does |
|---|---|
| `pnpm check` | engine freshness + format + typecheck + tests + build |
| `pnpm test` / `pnpm typecheck` | individually |
| `pnpm build` / `pnpm preview` | production build |
| `pnpm engine` / `pnpm engine:check` | regenerate / verify the standalone runtime engine |

## Exports

- **SVG / PNG** snapshots (drop into a HyperFrames video or a page)
- **`.avatar.json`** plus the standalone engine, to play the avatar in React or framework-free ESM without the Studio
- **Project JSON** full backup

## Pitfalls

- **AGPL-3.0**: shipping or *hosting* a modified version of the studio obliges you to publish your source under AGPL. Exported `.avatar.json` assets are fine to use, but check before embedding the engine code in a closed-source client app.
- Data lives only in browser localStorage, so clearing site data deletes the project. Export a backup often.
- The project format is pre-release. Old files may not load after updates without a migration.
- Never hand-edit `src/features/export/standaloneEngine.generated.ts`. Run `pnpm engine`.
- Read the repo's `AGENTS.md` / `CONTEXT.md` before an agent modifies it.
