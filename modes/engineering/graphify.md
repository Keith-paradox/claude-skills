---
name: graphify
domain: engineering
description: Graphify turns a codebase (plus docs, schemas, PDFs) into a local tree-sitter knowledge graph the agent queries instead of grepping. God nodes, communities, path/explain/affected, PR review with graph context.
source: https://github.com/Graphify-Labs/graphify
license: Apache-2.0 + MIT
updated: 2026-10-11
---

# Graphify (codebase → knowledge graph)

**Repo**: github.com/Graphify-Labs/graphify (about 125k stars). PyPI package **`graphifyy`** (double-y; other `graphify*` packages are unaffiliated). CLI command `graphify`. **Tested with**: CLI v0.9.48 via `uv`, and the `/graphify` skill at `~/.claude/skills/graphify` (user level, 2026-10-11).

Code is parsed locally with tree-sitter (no LLM, no embeddings, not a vector index). Edges are tagged `EXTRACTED` (explicit in source) or `INFERRED`. Output goes to `graphify-out/`: `graph.html` (interactive), `GRAPH_REPORT.md` (god nodes, communities, suggested questions), `graph.json`.

## Use

```bash
/graphify .                          # in chat: build the graph for this repo
graphify update .                    # CLI: re-extract code only, no LLM
graphify query "how does auth flow"  # scoped subgraph (--budget N tokens, default 2000)
graphify path "UserService" "DatabasePool"
graphify explain "RateLimiter"
graphify affected "PaymentClient"    # reverse traversal: what breaks if X changes
graphify god-nodes --top 15
graphify cluster-only . --no-label   # recluster without LLM community naming
graphify merge-graphs a.json b.json  # cross-repo graph
graphify clone <github-url>          # clone a repo to ~/.graphify/repos/ for /graphify
```

Use it when: you're onboarding to an unfamiliar or large repo, when "where is X used / what calls Y" would otherwise take many greps, and for blast-radius checks before a refactor (`affected`).

## Per-project setup (opt in, project by project)

These **modify the project**, so ask before running them in a repo:

```bash
graphify hook install     # git post-commit/post-checkout hooks: auto-rebuild + graph.json merge driver
graphify claude install   # appends a graphify section to the project's CLAUDE.md + a PreToolUse hook-guard
```

Optional MCP server: `uv tool install "graphifyy[mcp]"`.

## Privacy defaults (security-first)

- **Query logging is ON by default** → `~/.cache/graphify-queries.log`. Opt out with `GRAPHIFY_QUERY_LOG_DISABLE=1`.
- Code parsing is local. **Docs/PDF/image passes, community labeling and `graphify extract` call an LLM backend** auto-detected from whatever API key is in the env (Gemini/Anthropic/OpenAI/…). On client or proprietary code, use `update` / `--code-only` / `--no-label`, or check env vars first.
- Add `graphify-out/` to `.gitignore` unless the team wants the graph committed.

## Pitfalls

- `pip install graphify` installs the wrong package. `uvx graphify install` fails: use `uvx --from graphifyy graphify ...`.
- In a real PowerShell prompt, `/graphify .` is not a command. Use `graphify ...`. The slash form only works in chat.
- `graphify install --platform claude` (user skill copy) also appended a 3-line `# graphify` section to `~/.claude/CLAUDE.md`. `graphify claude install` is the *project* CLAUDE.md variant.
- "80% fewer tokens" and Graphify Cloud are vendor marketing. The published benchmarks measure recall and accuracy.
- Coexists with GitNexus where a project already uses it: GitNexus stays the per-project impact gate, and Graphify is the portable alternative.
