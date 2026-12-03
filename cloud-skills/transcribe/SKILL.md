---
name: transcribe
description: Speech-to-text for the Claude app. Use automatically, without being asked, whenever the user uploads or links audio or video and wants the words out of it, a transcript, subtitles, an SRT, meeting or voice-note notes, or asks what is said in a recording. Language-aware model choice (dedicated Thai model, Whisper for others) with sherpa-onnx, timestamped SRT and TXT output.
---

# Transcription (cloud)

Runs `transcribe.py` (sherpa-onnx) inside Claude's sandbox. `transcription.md` explains model choice by language. Read it when the language isn't English or the quality looks off.

## Run

```bash
S=/mnt/skills/user/transcribe   # the folder holding this SKILL.md; find it with: find / -name transcribe.py -path "*transcribe*" 2>/dev/null
pip install -q --break-system-packages sherpa-onnx numpy imageio-ffmpeg
python $S/transcribe.py --lang en --out /mnt/user-data/outputs /mnt/user-data/uploads/<file>
# Thai: --lang th (uses the Thai zipformer). Other languages: --lang <iso> (whisper-small).
# Best multilingual accuracy, slower: --model whisper-large-v3
```

It writes `<name>.srt` and `<name>.txt` to outputs. Give the user the files plus a short summary of what was said, and flag any patches that look garbled.

## Pitfalls

- **Pick the model by language.** whisper-turbo int8 is broken on Thai (it loops). Thai always uses `thai-zipformer`.
- The first run downloads the model from GitHub (Thai is ~70 MB, whisper-small ~350 MB, large-v3 ~1 GB). If the download is blocked, tell the user to allow `github.com` and `objects.githubusercontent.com` in claude.ai network settings.
- The sandbox has time limits. For files over ~30 min, run it in the background (`nohup ... &`), poll the log, and rely on its resume support (re-running continues where it stopped).
- The phone app may not accept large uploads. Suggest compressing to audio only (m4a/mp3) first.
