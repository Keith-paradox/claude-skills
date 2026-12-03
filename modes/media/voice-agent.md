---
name: voice-agent
domain: media
description: Hugging Face's speech-to-speech pipeline — self-hosted, real-time two-way voice agent (VAD → STT → LLM → TTS) served over the OpenAI Realtime protocol. Distinct from transcription.md's offline file-to-text job.
source: https://github.com/huggingface/speech-to-speech
license: Apache-2.0
updated: 2026-10-19
---

# Voice Agent (Hugging Face speech-to-speech)

**Repo**: github.com/huggingface/speech-to-speech (13.5k+ stars). Maintainer: Hugging Face.

## What it is

A self-hosted, real-time duplex voice agent, not a file transcriber. Pipeline: **Silero VAD** (detects speech) → **Parakeet TDT** (speech-to-text) → an **LLM** of your choice (e.g. Qwen3.5-4B) → **Qwen3-TTS** (text-to-speech). Served over WebSocket/WebRTC using the **OpenAI Realtime protocol**, so clients written against OpenAI's Realtime API work against this with a different endpoint.

## When to use this vs. transcription.md

| Need | Use |
|---|---|
| Turn an existing audio/video file into text/subtitles | [transcription.md](transcription.md) — offline sherpa-onnx/Whisper, no LLM, no reply |
| Build a live voice assistant that listens and talks back | **This file** |

## Use

No specific run commands were independently re-verified for this entry beyond the repo's own documented Realtime-protocol server — read the repo's README/quickstart before standing this up, since exact CLI/config flags weren't confirmed in this pass.

## Pitfalls

- Fully self-hosted only if every stage (STT, LLM, TTS) runs locally — swapping in a remote LLM API breaks the "nothing leaves the machine" property that makes this attractive over a hosted voice-agent SaaS.
- A real-time duplex pipeline (VAD→STT→LLM→TTS) needs real compute for low latency; check GPU requirements before assuming this runs acceptably without one.

## Reference

- [[modes/media/transcription]]
- [[modes/media/SKILL]]
