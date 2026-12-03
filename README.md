# Claude Code team skills

A ready-to-use skills library for Claude Code: **11 domains** (frontend, media, engineering, automation, diagrams, documents, sales, marketing, research, security, prompting), each a native skill that Claude loads **by itself** when a task touches it. You don't have to type a command or say "use the X skill".

Each domain is one folder in `modes/`, with a `SKILL.md` router (what to load and which tool ranks #1 for each job) plus its sub-skills, scripts and vendored skill packs.

## Install (5 minutes)

**Windows (PowerShell):**

```powershell
git clone https://github.com/Keith-paradox/claude-skills.git "$HOME\claude-skills"
cd "$HOME\claude-skills"
powershell -ExecutionPolicy Bypass -File .\install.ps1 -All
```

**macOS / Linux / WSL:**

```bash
git clone https://github.com/Keith-paradox/claude-skills.git ~/claude-skills
cd ~/claude-skills && ./install.sh --all
```

Restart Claude Code. Type `/` and you should see `frontend`, `media`, `engineering` and the rest.

What the installer does:

| Step | Option | What changes on your machine |
|---|---|---|
| Links each `modes/<domain>` into `~/.claude/skills/<domain>` | always | junctions (Windows) or symlinks; skips any domain name you already have |
| Creates `.env` from `.env.example` and your own `taste.md` from its template | always | files inside this repo, both gitignored |
| Adds the **Team skills** rules block to `~/.claude/CLAUDE.md` | `-WithClaudeMd` / `--with-claude-md` (in `-All`) | appends a block between `<!-- team-skills:start/end -->` markers; re-running replaces only that block |
| Adds a one-line reminder hook on every prompt | `-WithHook` / `--with-hook` (in `-All`, needs Node.js) | copies `hooks/skill-reminder.js` to `~/.claude/hooks/` and adds it to `~/.claude/settings.json` (backed up first) |

**Update:** `git pull`. The links point into this folder, so there is nothing to re-install. Re-run the installer only to pick up a new domain or a changed rules block.

**Uninstall:** delete the links in `~/.claude/skills/`, the block between the markers in `~/.claude/CLAUDE.md`, and the `team-skill-reminder.js` hook entry in `~/.claude/settings.json`.

## How "use it without being asked" works

Three layers, each doing one job:

1. **Skill descriptions.** Every domain's `SKILL.md` starts with "Use automatically, without being asked, whenever…". Claude Code matches each request against these descriptions and loads the skill.
2. **The rules block** (`templates/CLAUDE.md`, added to your global `CLAUDE.md`): load the domain before starting, follow the domain's ranking, the **always-on** skills (pre-merge gate before "done", systematic debugging for bugs, verification before claiming success, design-options picker before a new design, `raea check` on every video), one-pop-up offers for skills that could add value, and security-first. Edit your copy freely; a project's own `CLAUDE.md` always wins.
3. **The reminder hook** adds one line to every prompt so the rules don't fade in long sessions.

## Companion tools

The routers rank and call these tools. Install the ones you need once per machine:

| Tool | Used by | Install |
|---|---|---|
| **Ponytail** (write-less-code mode + `/ponytail-review`) | engineering, always-on review | `/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail` |
| **HyperFrames** (#1 for 2D video) | media | `claude plugin marketplace add heygen-com/hyperframes` then `claude plugin install hyperframes@hyperframes` (Node 22+, FFmpeg) |
| **impeccable** (design commands) | frontend, always on for UI | `npx skills add pbakaus/impeccable -g -a claude-code --copy` |
| **claude-video** (`/watch`) | media | `/plugin marketplace add bradautomates/claude-video` then `/plugin install watch@claude-video` |
| **designlang** (design system from a URL) | frontend, media | `npm i -g designlang@13.4.1 && designlang install-browser` |
| **graphify** (codebase knowledge graph) | engineering | `uv tool install graphifyy` |
| **raea** (3D, games, `raea check` video QA) | media | see `modes/media/raea.md` (install from the release zip, verify the sha256) |
| **motionmaxxing, Bang Motion, claude-animation-skills** | media | one command each, in `modes/media/<name>.md` |

MCP connectors (Composio/Rube, Excalidraw, Higgsfield, Figma…) are optional; each router says what it needs. Anything that spends credits (Higgsfield, HeyGen, ElevenLabs) asks before running.

## API keys

Fill in only what you use in `.env` (gitignored): `GEMINI_API_KEY` and `HF_TOKEN` for image generation, `watch.py` and Hugging Face tools; `ELEVENLABS_API_KEY` for paid voices. Scripts read the environment first, then `.env`. Never commit keys or paste them into chat.

## claude.ai (web, desktop and phone apps)

`cloud-skills/build.py` packages the domains as zips you can upload as skills in the Claude app: `pip install pyyaml`, then `python -I cloud-skills/build.py`, then upload `cloud-skills/dist/*.zip` in claude.ai's skill settings. The cloud copies say what is unavailable there (local CLIs, plugins, hooks). The `image-gen` and `watch-video` zips need their keys in `.env` and **contain those keys**, so never share or commit `dist/`.

## Repository layout

```
modes/<domain>/SKILL.md          domain router: sub-skill table, "Choosing a tool" ranking, cross-routes
modes/<domain>/<tool>.md         one sub-skill: what it does, when to pick it, install, pitfalls
modes/<domain>/<name>/SKILL.md   a bigger skill with scripts/evals, or a vendored upstream pack
templates/CLAUDE.md              the rules block the installer adds to ~/.claude/CLAUDE.md
hooks/                           the reminder hook and the settings.json merge helper
cloud-skills/                    claude.ai packaging
```

## Licences

The library's own files are free to use inside the team. Vendored packs keep their upstream licences next to them (`modes/*/mengto/LICENSE` + `NOTICE.md`, MIT; `modes/engineering/superpowers/NOTICE.md`, MIT; `modes/engineering/addy/NOTICE.md`, MIT). Tools installed from upstream follow their own licences: each sub-skill's frontmatter has a `license:` line, and the media router lists the ones with conditions (Avatar Lab AGPL-3.0, raea FSL-1.1, NullMotion no licence: study only).

## Changes and new skills

This repo is exported from the maintainer's own library, so edits made directly here are overwritten by the next export. Open an issue or a PR with the change; the maintainer ports it to the source and re-exports. New skills go into the existing domain they belong to (`modes/<domain>/<tool>.md`) with a row in that domain's `SKILL.md` table, and a slot in its "Choosing a tool" ranking when it overlaps an existing tool.
