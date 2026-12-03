---
name: rag-anything
domain: documents
description: HKUDS RAG-Anything — Python multimodal RAG on LightRAG; parses PDFs/Office/images/tables/equations/audio/video into a knowledge graph and answers questions over them.
source: https://github.com/HKUDS/RAG-Anything
license: MIT
updated: 2026-11-17
---

# RAG-Anything (question-answering over large mixed-media document sets)

About 24.6k stars, from HKUDS (the University of Hong Kong data science lab that also makes LightRAG), with an arXiv paper (2510.12323). It's a **Python library you build with**, not a drop-in skill. **Not installed.**

## Everything it does, and when to pick it

| Capability | Notes | Pick it when… |
|---|---|---|
| Parse anything | PDFs, Office, images, TXT/MD, HTML via MinerU 3.x / Docling / PaddleOCR; audio (faster-whisper); video (scenes + keyframe captions + transcript) | a pile of mixed documents is too big to just read |
| Modality processors | images (vision model), tables, LaTeX equations | specs, contracts or reports with tables and diagrams |
| Multimodal knowledge graph | entities and cross-modal relations | "how does X in doc A relate to Y in doc B" |
| Hybrid retrieval | vector + graph traversal, ranked by modality; optional vision-enhanced queries | repeated questions over the same corpus |
| Ops | batch insert, insert pre-parsed content, custom processors, delete docs, reuse a LightRAG instance | building a RAG backend for an app |

## Install

`pip install 'raganything[all]'` (Python 3.10–3.13). Needs LibreOffice (Office files) and ffmpeg (video). MinerU downloads several GB of models on first use. Needs an OpenAI-compatible LLM, embedding and vision endpoint; Ollama works for fully local use.

## Pitfalls

- Document content goes to whichever LLM you configure. For confidential documents use Ollama, or a provider covered by an agreement.
- The from-source path runs `curl | sh` for uv. Prefer the pip install.

