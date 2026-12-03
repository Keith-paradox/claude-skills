---
name: pentagi
domain: security
description: PentAGI (VXControl) — self-hosted multi-agent autonomous penetration-testing app for AUTHORIZED engagements; reference entry, run only on an isolated VM.
source: https://github.com/vxcontrol/pentagi
license: MIT + EULA
updated: 2026-11-17
---

# PentAGI (autonomous network pentest, reference only)

About 34k stars, made by VXControl (a security company). A standalone Docker app, not a Claude Code skill (MCP is offered only in the paid Enterprise edition). **Not installed. Don't install it on your workstation.**

**Authorization first:** it really attacks networks (nmap, Metasploit, sqlmap). Scope rests on the EULA and on the rules of engagement written into the prompt; no scope allowlist enforced in code was found. Use it only against hosts covered by a written engagement, from an isolated VM.

## Everything it does, and when to pick it

| Capability | Notes |
|---|---|
| Autonomous pentest flows | researcher/developer/infra/planner/reflector/monitor agents plan and run 20+ tools in Kali-style Docker sandboxes |
| Memory + knowledge graph | Postgres with pgvector; optional Neo4j/Graphiti graph of hosts, services and findings |
| Search | built-in scraper browser; Tavily, Firecrawl, Perplexity, DuckDuckGo, Google, SearXNG, Sploitus (exploit search) |
| Reports | Markdown/PDF, including exploitation guides |
| APIs and steering | REST + GraphQL with bearer tokens, flow templates, an assistant view to steer a running flow |
| Observability | optional Grafana/Prometheus, Langfuse, OpenTelemetry |
| LLMs | Anthropic, OpenAI, Gemini, Bedrock, Ollama/vLLM, DeepSeek, Qwen, Mistral, xAI, OpenRouter, any OpenAI-compatible endpoint |

**Pick it when:** a scheduled, authorized infrastructure pentest of a staging network needs automated breadth before a human tester goes deep. Never for production, and never as a replacement for a contracted pentest.

## Pitfalls

- The installer is a closed binary from pentagi.com. The main container runs as **root with `/var/run/docker.sock` mounted**, which gives it root-equivalent control of the host. Hence the isolated VM.
- The backend checks an update server (`UPDATE_SERVER_HOST`).
- Needs Docker, 2 vCPU / 4 GB RAM / 20 GB disk, and at least one LLM key.

