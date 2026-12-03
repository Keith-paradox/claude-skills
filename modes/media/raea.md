---
name: raea
domain: media
description: raea (Render Anything Engine): React/TypeScript compositions rendered on the local GPU (Rust + Bevy). Video, motion graphics, real 3D, playable games, native/web apps, footage cut by its words, beat maps, MP4 quality checks.
source: https://github.com/shinyobjectz/raea
license: FSL-1.1-ALv2 (any use except a product competing with raea; each version turns Apache-2.0 after 2 years)
updated: 2026-11-17
---

# raea (React/TSX → GPU render)

**Repo**: github.com/shinyobjectz/raea (Shane Murphy, about 2.7k stars, first release 2026-11-11, a release most days). A composition is a React component that draws frame N. The same `.tsx` renders to MP4, PNG or WAV, plays live as a game, or opens as an app window. Its API looks like Remotion's (`Composition`, `useCurrentFrame`, `interpolate`, `Sequence`, `AbsoluteFill`), so Remotion code ports across with few changes.

## Tested setup (verified 2026-11-17, v0.1.6, Windows 11)

- Installed by hand from the GitHub release zip, after checking it against the published sha256, into `~/.raea`. The official installer's `irm | iex` was not used.
- **Not on PATH.** Call `~/.raea/bin/raea.exe` (Git Bash) or `& "$HOME\.raea\bin\raea.exe"` (PowerShell). The user can add `%USERPROFILE%\.raea\bin` to his user PATH himself.
- raea's own skill was **not** copied into `~/.claude/skills`, and its hooks and Blender MCP server were **not** installed. Read the installed copy instead (see "The full manual" below). The quick-check hook would fire on `.tsx` saves, and the user's work repos are full of `.tsx` files.
- Smoke tests passed: a 2D card rendered at about 22 ms a frame, a 3D turntable with shadows at about 65 ms a frame, and `raea check` ran on the MP4. The first render of a session takes about 25–35 s to warm up.
- Windows encodes H.264 Constrained Baseline + Opus (openh264), not H.264 High + AAC. Always hand over an ffmpeg share copy too (see Deliver).
- The local audio models (`raea sao` uses Core ML; `raea tokensynth`) are Mac-first and not installed. Treat them as unavailable on Windows.

## Update

```bash
gh release download vX.Y.Z -R shinyobjectz/raea -p 'raea-X.Y.Z-windows-x86_64.zip*' -D <new empty dir>
sha256sum -c raea-X.Y.Z-windows-x86_64.zip.sha256    # must say OK
# unzip, then replace ~/.raea/bin and ~/.raea/share with the zip's raea/bin and raea/share
~/.raea/bin/raea.exe --version
```

## The full manual

raea ships a large agent skill (16 routers plus `3d/`, `motion/`, `craft/` and generated CLI/SDK references) that matches the installed version. **Before writing any raea code, read:**

- `~/.raea/share/raea/skills/raea/SKILL.md`: the workflow (workspace → project → plan → make → check → show → deliver)
- the router it names for the job: `footage.md`, `graphics.md`, `sound.md`, `3d.md`, `games.md`, `apps.md`, `gen.md`, `delivery.md`, `fingerprint.md`
- `raea guide craft` right before any edit, and `raea skill --reference cli|sdk` for exact flags. Don't guess them.

This file only says **when** to pick raea and what holds on Windows. The installed skill says **how**.

## Everything it does, and when to pick it

| Capability | Verb / API | Pick raea over the alternatives when… |
|---|---|---|
| **2D video & motion graphics** | `raea render x.tsx -o x.mp4` | it's long, 4K, or many variants (GPU render beats HyperFrames' headless Chrome), or the source is already React/Remotion |
| **Real 3D scenes** | `raea/3d`, `raea/mesh`, `raea/pbr`, `raea/light`, `raea/camera`; glTF; `<R3F>` / `<Three>` for three.js | product turntables, architecture/system flythroughs, PBR materials, shadows, physics. HyperFrames' Three.js adapter is fine for a small 3D accent only |
| **3D into real footage** | `raea track clip.mp4` → `<Matchmove>` | placing a 3D object into filmed footage |
| **Gaussian splats** | `raea splat train video -o x.ply` → `<Splat>` | turning a phone video of a place or object into a 3D scene (setup heavy; GPU) |
| **Physics / liquids / cloth** | `<Physics>`, `<Goo>`, `raea physics bake`, `raea clothes` | anything that must fall, pour, collide or drape believably |
| **Playable games** | `raea play x.tsx`, `useGameState`, `useInput` | an interactive demo, onboarding game, competition/team game. `export-game` builds Mac targets only |
| **Desktop apps (web or native UI)** | `raea app run|check app.tsx`, `--target web|native` | a small standalone tool window; `raea app check --png` screenshots each step. `app bundle` is Mac-only |
| **Footage cut by its words** | `raea cut TAKE "line" ...`, `raea frame TAKE` | recutting a talking-head or demo recording by transcript, framing faces/screens |
| **Cut to music** | `raea song FILE --plot map.png` | beat/section/drop map of a song. Also useful for timing a **HyperFrames** music video |
| **Quality gate for any MP4** | `raea check video.mp4 [--shape 9:16 --platform reels]` | **any** finished export, including HyperFrames or Higgsfield output: clipped text, contrast, safe areas, freezes, flashing, loudness |
| **Brand kit from a website** | `raea brand DOMAIN` | a quick kit inside a raea project. For a full design system (tokens, Tailwind, shadcn, DESIGN.md), designlang ([[modes/frontend/design-extract]]) ranks #1 |
| **Media utilities** | `raea media probe|still|sheet|loudness|cuts|freezes|trim|concat` | contact sheets, loudness, cut detection without hand-writing ffmpeg |
| **Hand off to an editor** | `raea export capcut x.tsx` | The user or someone else wants to finish the edit in CapCut |
| **3D round-trip** | `raea blender open|back`, `raea godot export|back`, `raea scene export` | modelling in Blender or a level in Godot, with edits written back into the TSX |
| **Generated media** | `raea gen image|video|music|sfx|speech|mesh` | only with a provider key (fal, Replicate, OpenRouter…). Prefer Higgsfield (already connected) unless raea's flow format is the point |
| **Taste fingerprint** | `raea fingerprint ...`, `raea judge` | long-running video work where the user's notes should train a reviewer. Skip for one-offs |

**Ignore on Windows:** `raea index` / `raea motion` / `raea neural` (Apple Neural Engine or MLX), `raea bundle` (iPhone), the `raea show` / feed steps (need the raea desktop app; without it, show files to the user directly).

## Minimal loop (headless, no app)

```bash
R=~/.raea/bin/raea.exe
$R init                                   # in a fresh project folder
$R check piece.tsx --quick                # text fit in 3 stills, ~1 s
$R render piece.tsx --at 0,45,89 -o frames/   # look at stills before a full render
$R render piece.tsx -o out/piece.mp4 --manifest out/render.json
$R check out/piece.mp4 --manifest out/render.json
```

Core rules: everything that moves reads `useCurrentFrame()` (no `useState`/timers); clamp every `interpolate`; radians for rotations and `fov`; cue on `word("phrase")`, not guessed frames.

## Deliver

- Final: `--quality master` (motion graphics, type) or `--quality high` (film). Review versions: no flag.
- Share copy (needed on Windows' baseline encode): `ffmpeg -i film.mp4 -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart film-share.mp4`.
- Render each version to a new file (`piece-v2.mp4`), never over the last.

## Pitfalls

- **Young and fast-moving.** It's 6 days old at the time of writing and Windows is its least-tested platform. Pin the version you start a project on, and don't update mid-project.
- The render's `exposure` warning is a 3D light meter. It fires falsely on flat 2D cards (black background + white text). Ignore it for 2D.
- `raea bug` sends words-only reports to raea's server. Use `--dry-run` first, and never include client or company details.
- Network: nothing is sent unless asked; `RAEA_OFFLINE=1` refuses everything.
- Licence: fine for the user's own and client videos. Not fine for building a competing render product.

