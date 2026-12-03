---
name: claude-video
domain: media
description: bradautomates/claude-video ("/watch") — lets Claude watch a video (URL or file): timestamped frames + transcript, or a Gemini answer over the whole video.
source: https://github.com/bradautomates/claude-video
license: MIT
updated: 2026-11-17
---

# claude-video (`/watch`: understanding a video as input)

About 21k stars, individual author, tested in CI including on Windows. **Installed 2026-11-17** (plugin `watch@claude-video` v0.3.2, user scope; yt-dlp + Deno via winget; `~/.config/watch/.env` has `WATCH_ENGINE=local`; setup check reports ready). No Whisper backend is configured, so it uses captions only; set one with `setup.py --backend groq|openai` when a captionless video needs a transcript. The library's only tool for *reading* a video's visuals; transcription.md handles audio only.

## Everything it does, and when to pick it

| Capability | Notes | Pick it when… |
|---|---|---|
| Fetch | yt-dlp (YouTube and most sites) or a local file; `--start/--end` range; cookies only when asked | any video URL or file to analyse |
| Frames | ffmpeg at transcript-only / efficient (50) / balanced (100) / token-burner (uncapped); pin extra timestamps | "what happens on screen at 2:10", UI walkthroughs, bug-repro recordings |
| Transcript | native captions first, else local WhisperX, Groq or OpenAI Whisper | talks, tutorials, meetings |
| Gemini engine | Gemini watches the whole video and sound, answers with timestamps | long videos where frames would cost too many tokens. **Uploads the video to Google** |

**Cross-domain uses:** research (competitor demos, tutorials), marketing (ad teardowns, next to NullMotion), engineering (watching a screen-recorded bug report), and media (reviewing a finished render's pacing alongside `raea check`).

## Install (when the user asks)

`/plugin marketplace add bradautomates/claude-video` → `/plugin install watch@claude-video`. Needs Python 3.10+, FFmpeg (already on PATH), yt-dlp and Deno: `winget install yt-dlp.yt-dlp DenoLand.Deno`. Optional keys go in `~/.config/watch/.env`.

## Pitfalls

- **Set `WATCH_ENGINE=local` for anything private** (client footage, internal demos). The setup wizard recommends Gemini, which uploads the video.
- WhisperX setup runs the official uv installer through `irm | iex` and pulls PyTorch. WhisperX is untested on Windows; use Groq/OpenAI or captions instead.
- It adds a 5-second SessionStart check every session (advisory only).

