---
name: watch-video
description: Video understanding for the Claude app. Use automatically, without being asked, whenever the user shares a video file or a YouTube link and wants it watched, summarised, reviewed, timestamped, questioned (what happens at 2:10, what does the speaker say), or turned into notes, an ad teardown or a bug-repro analysis. Extracts frames and a transcript in the sandbox, or asks Gemini over the whole video.
---

# Watch a video (cloud)

`watch.py` in this folder has two modes. `keys.env` holds your GEMINI_API_KEY. Never print it.

| Situation | Mode |
|---|---|
| Uploaded file, private or client footage, or detail on screen matters | **Frames + transcript** (nothing leaves the sandbox) |
| YouTube link | **Gemini** (Gemini fetches it itself, so the sandbox doesn't need to download it) |
| Long video (20+ min) where frames would cost too many tokens | **Gemini**, but say first that it uploads the video to Google |

## Run

```bash
S=/mnt/skills/user/watch-video   # the folder holding this SKILL.md; find it with: find / -name watch.py -path "*watch-video*" 2>/dev/null
pip install -q --break-system-packages sherpa-onnx numpy imageio-ffmpeg

# Frames + transcript: then view the frames (they're named by timestamp) and read the .txt
python $S/watch.py /mnt/user-data/uploads/<file> --out /tmp/watch --frames 40 --lang en

# Gemini over the whole video (file or YouTube URL)
python $S/watch.py "https://www.youtube.com/watch?v=ID" --ask "Summarise with timestamps"
```

Look at the frames with your image viewer (open each `frame_MM-SS.jpg`) alongside the transcript, then answer with timestamps. Use `--frames 20` for a quick look and `--frames 80` or more for UI walkthroughs. Thai audio: `--lang th`.

## Pitfalls

- If the network is blocked, tell the user which host to allow in claude.ai network settings: `generativelanguage.googleapis.com` (Gemini), `github.com` and `objects.githubusercontent.com` (transcription models).
- Videos with no audio track print "transcript failed". The frames are still valid.
- The Gemini key is free for video understanding but rate-limited. On HTTP 429, fall back to frames.
