---
name: diagrams
description: Diagramming domain. Use automatically, without being asked, whenever the user wants a diagram, flowchart, architecture sketch, system map, mind map or whiteboard drawing. It builds and refines diagrams on a live Excalidraw canvas through 26 MCP tools.
tags: [diagramming, canvas, visualization, mcp]
triggers: ["load excalidraw skill", "use excalidraw", "excalidraw mode", "draw a diagram", "create an excalidraw diagram", "open the canvas", "excalidraw"]
updated: 2026-10-11
---

# Diagrams Domain (Excalidraw)

## What This Skill Does

Build, inspect, and iteratively refine diagrams on a live Excalidraw canvas using 26 MCP tools. Think in terms of canvas elements — rectangles, arrows, text, groups — and use the AI feedback loop (`describe_scene` → refine → repeat) to get diagrams right. Always snapshot before destructive operations and export at session end.

## Choosing a tool (ranked, set 2026-11-17)

Auto-route to **#1** and state the pick in one line. Ask the user only on a close call.

| Job | #1 | #2 | #3 |
|---|---|---|---|
| Flowchart / sequence / ERD inside a README, PR, doc or chat | **Mermaid** in a fenced block (renders on GitHub, zero setup) | Excalidraw `create_from_mermaid` for a hand-drawn look | — |
| Architecture sketch or whiteboard to iterate on visually | **Excalidraw** (this file; needs the MCP server running) | Figma FigJam (`figma:figma-use-figjam`, `figma:figma-generate-diagram`; needs the Figma connector signed in) | Mermaid |
| AWS deployment / cloud topology, trust zones, subnets | **`aws-deployment-diagram`** skill (draw.io + deployment doc; a project-level skill, where the repo has one) | Excalidraw | — |
| Polished diagram for a design file or slides | **Figma / FigJam** | Excalidraw `export_to_image` (PNG/SVG) | — |
| Animated diagram / system flythrough as video | → [[modes/media/SKILL]] (HyperFrames 2D, raea 3D) | — | — |
| Chart from data (bars, lines, KPIs) | → `dataviz` skill, not a diagram | — | — |

## Auto-activate when

- The user asks to draw, diagram, visualize, or map something (flowchart, architecture diagram, ERD, sequence diagram, etc.)
- The user mentions "Excalidraw", "canvas", "diagram", or "whiteboard"
- Any request that would be better shown as a visual than explained in text

---

## Quick-Start

### One-Time Setup (first use only)

```bash
# 1. Clone and build
git clone https://github.com/yctimlin/mcp_excalidraw.git
cd mcp_excalidraw
npm ci && npm run build

# 2. Register the MCP server with Claude Code (user-level, persists)
claude mcp add excalidraw --scope user \
  -e EXPRESS_SERVER_URL=http://localhost:3000 \
  -e ENABLE_CANVAS_SYNC=true \
  -- node /ABSOLUTE/PATH/TO/mcp_excalidraw/dist/index.js
```

**Or Docker (skip build entirely):**
```bash
docker run -d -p 3000:3000 --name mcp-excalidraw-canvas \
  ghcr.io/yctimlin/mcp_excalidraw-canvas:latest
```

### Every Session

```bash
# Terminal 1 — start canvas server (keep running)
cd mcp_excalidraw
PORT=3000 npm run canvas

# Verify it's up
curl http://localhost:3000/health
```

Open `http://localhost:3000` in a browser tab — **required for image export and screenshots**.

### Stop / Teardown

When the user says **"stop"**, export the scene first (if unsaved), then shut down:

```bash
pkill -f "npm run canvas" 2>/dev/null || true
pkill -f "node.*mcp_excalidraw" 2>/dev/null || true
kill $(lsof -ti :3000) 2>/dev/null || true
docker stop mcp-excalidraw-canvas 2>/dev/null || true
```

**Stop sequence:**
1. Call `export_scene` → save to a `.excalidraw` file (never skip this).
2. Run the kill commands above.
3. Confirm: `curl http://localhost:3000/health` should time out or refuse connection.

---

## Available Tools (26 Total)

### Element CRUD

| Tool | What it does |
|---|---|
| `create_element` | Create one element (rectangle, ellipse, diamond, arrow, line, text, frame, image) |
| `get_element` | Read element properties by ID |
| `update_element` | Modify element properties (position, size, style, label) |
| `delete_element` | Remove element by ID |
| `query_elements` | Search/filter elements by type, label, property |
| `batch_create_elements` | Create multiple elements in one call — prefer this for efficiency |
| `duplicate_elements` | Clone one or more elements with optional offset |

### Layout

| Tool | What it does |
|---|---|
| `align_elements` | Align to left/right/top/bottom/center-horizontal/center-vertical |
| `distribute_elements` | Even spacing horizontally or vertically |
| `group_elements` | Group elements together |
| `ungroup_elements` | Break a group apart |
| `lock_elements` | Lock elements against accidental edits |
| `unlock_elements` | Unlock locked elements |

### Scene Awareness

| Tool | What it does |
|---|---|
| `describe_scene` | Get a text description of all elements on canvas — use for AI feedback |
| `get_canvas_screenshot` | Get PNG screenshot of current canvas state (requires browser open) |

### File I/O

| Tool | What it does |
|---|---|
| `export_scene` | Export full canvas to `.excalidraw` JSON |
| `import_scene` | Load a `.excalidraw` JSON file onto canvas |
| `export_to_image` | Export as PNG/SVG (requires browser open) |
| `export_to_excalidraw_url` | Generate shareable excalidraw.com URL |
| `create_from_mermaid` | Convert Mermaid diagram syntax to Excalidraw elements |

### State Management

| Tool | What it does |
|---|---|
| `clear_canvas` | Wipe all elements (destructive — snapshot first) |
| `snapshot_scene` | Save in-memory snapshot |
| `restore_snapshot` | Roll back to last snapshot |

### Viewport & Guide

| Tool | What it does |
|---|---|
| `set_viewport` | Pan/zoom the canvas view |
| `read_diagram_guide` | Read built-in design guide for diagram best practices |

---

## Key Patterns

### 1. Iterative Build with AI Feedback Loop

```
batch_create_elements (scaffold)
  → describe_scene (verify)
  → update_element (refine)
  → describe_scene (verify again)
  → export_scene (save)
```

Never batch-create everything and assume it's right. Call `describe_scene` after major additions.

### 2. Session Discipline (In-Memory — No Auto-Save)

```
[start of session]  snapshot_scene          ← baseline
[mid-session]       snapshot_scene          ← before any clear_canvas or bulk delete
[end of session]    export_scene → file.excalidraw
```

Canvas server restart = all elements gone. Treat `export_scene` like hitting Save in any app.

### 3. Mermaid-to-Excalidraw Pipeline

```
create_from_mermaid (import structured definition)
  → describe_scene (see what was created)
  → update_element / align_elements (clean up layout)
  → export_to_excalidraw_url (share)
```

### 4. Efficient Element Creation

Always use `batch_create_elements` over repeated `create_element` calls for 3+ elements.

---

## Known Pitfalls

- **Canvas server must be running first** — MCP tools fail silently if the canvas server is down. Always verify with `curl http://localhost:3000/health` before starting.
- **Image export / screenshots need browser** — `export_to_image` and `get_canvas_screenshot` require the canvas UI open at `localhost:3000` in a browser tab.
- **Elements clear on restart** — in-memory only. Export/import are the only persistence mechanisms.
- **Absolute path required** — the `claude mcp add` command needs the full absolute path to `dist/index.js`, not relative.
- **Windows + .cjs scripts** — run explicitly with `node scripts/foo.cjs` in bash, not `./foo.cjs`.
- **Linux Docker networking** — add `--add-host=host.docker.internal:host-gateway` if MCP server can't reach the Docker-hosted canvas server.

---

