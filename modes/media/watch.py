#!/usr/bin/env python3
"""Let Claude "watch" a video. Two modes:

  Frames + transcript (local, nothing uploaded):
    python watch.py video.mp4 --out ./watch [--frames 40] [--lang en] [--no-audio]
    -> ./watch/frame_MM-SS.jpg (evenly spaced) + ./watch/<stem>.txt/.srt via transcribe.py

  Ask Gemini (uploads the file to Google; YouTube links work without downloading):
    python watch.py video.mp4 --ask "What happens at the end?"
    python watch.py https://www.youtube.com/watch?v=ID --ask "Summarise with timestamps"

GEMINI_API_KEY from the environment, keys.env beside this script, or the repo's .env.
"""
import argparse, json, mimetypes, os, pathlib, re, shutil, subprocess, sys, time, urllib.error, urllib.request

HERE = pathlib.Path(__file__).resolve().parent
API = "https://generativelanguage.googleapis.com"
MODELS = ["gemini-3.5-flash", "gemini-3.8-flash", "gemini-flash-latest"]  # tried in order unless --model is given


def env_key(name):
    for f in (HERE / "keys.env", HERE.parents[1] / ".env"):
        if not os.environ.get(name) and f.is_file():
            os.environ.update(l.split("=", 1) for l in f.read_text().splitlines() if l.startswith(name + "="))
    return os.environ.get(name, "").strip() or sys.exit(f"{name} not set")


def ffmpeg_exe():
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        sys.exit("ffmpeg not found: pip install imageio-ffmpeg")


def duration(ff, src):
    err = subprocess.run([ff, "-hide_banner", "-i", src], capture_output=True, text=True).stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err)
    if not m:
        sys.exit(f"could not read duration:\n{err[-500:]}")
    h, mi, s = m.groups()
    return int(h) * 3600 + int(mi) * 60 + float(s)


def frames(src, out, n):
    ff = ffmpeg_exe()
    dur = duration(ff, src)
    n = max(1, min(n, int(dur) or 1))
    for i in range(n):
        t = dur * (i + 0.5) / n
        name = out / f"frame_{int(t // 60):02d}-{int(t % 60):02d}.jpg"
        subprocess.run([ff, "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", src, "-frames:v", "1",
                        "-vf", "scale='min(768,iw)':-2", "-q:v", "4", str(name)], check=True)
    print(f"{n} frames over {dur:.0f}s -> {out}")


def call(req, timeout=300):
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.headers, r.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode()[:500]}")


def ask_gemini(src, question, model):
    key = env_key("GEMINI_API_KEY")
    if re.match(r"https?://", src):  # Gemini fetches public YouTube links itself
        part = {"file_data": {"file_uri": src}}
    else:
        mime = mimetypes.guess_type(src)[0] or "video/mp4"
        data = pathlib.Path(src).read_bytes()
        hdrs, _ = call(urllib.request.Request(f"{API}/upload/v1beta/files", method="POST",
            data=json.dumps({"file": {"display_name": pathlib.Path(src).name}}).encode(),
            headers={"X-goog-api-key": key, "Content-Type": "application/json",
                     "X-Goog-Upload-Protocol": "resumable", "X-Goog-Upload-Command": "start",
                     "X-Goog-Upload-Header-Content-Length": str(len(data)),
                     "X-Goog-Upload-Header-Content-Type": mime}))
        _, body = call(urllib.request.Request(hdrs["X-Goog-Upload-URL"], data=data, method="POST",
            headers={"X-Goog-Upload-Offset": "0", "X-Goog-Upload-Command": "upload, finalize"}), timeout=900)
        f = json.loads(body)["file"]
        while f.get("state") == "PROCESSING":
            time.sleep(3)
            f = json.loads(call(urllib.request.Request(f"{API}/v1beta/{f['name']}", headers={"X-goog-api-key": key}))[1])
        if f.get("state") != "ACTIVE":
            sys.exit(f"upload failed: {f}")
        part = {"file_data": {"mime_type": mime, "file_uri": f["uri"]}}
    body = json.dumps({"contents": [{"parts": [part, {"text": question}]}]}).encode()
    models = [model] if model else MODELS
    for m in models:  # Google retires and overloads models often; move on for retired / rate-limited / busy
        req = urllib.request.Request(f"{API}/v1beta/models/{m}:generateContent", data=body, method="POST",
                                     headers={"X-goog-api-key": key, "Content-Type": "application/json"})
        try:
            res = json.load(urllib.request.urlopen(req, timeout=300))
        except urllib.error.HTTPError as e:
            if e.code in (404, 429, 503) and m != models[-1]:
                print(f"{m}: HTTP {e.code}, trying next model", file=sys.stderr)
                continue
            sys.exit(f"HTTP {e.code}: {e.read().decode()[:500]}")
        return print("".join(p.get("text", "") for p in res["candidates"][0]["content"]["parts"]))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src", help="video file, or a YouTube URL with --ask")
    ap.add_argument("--out", default="./watch")
    ap.add_argument("--frames", type=int, default=40)
    ap.add_argument("--lang", default="en")
    ap.add_argument("--no-audio", action="store_true")
    ap.add_argument("--ask", help="question for Gemini (uploads the video to Google)")
    ap.add_argument("--model", help="one Gemini model; default tries MODELS in order")
    a = ap.parse_args()

    if a.ask:
        return ask_gemini(a.src, a.ask, a.model)
    if re.match(r"https?://", a.src):
        sys.exit("URLs need --ask (Gemini). For frames, download the file first.")
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    frames(a.src, out, a.frames)
    if not a.no_audio:
        r = subprocess.run([sys.executable, "-I", str(HERE / "transcribe.py"), "--lang", a.lang,
                            "--out", str(out), a.src])
        if r.returncode:
            print("transcript failed (no audio track, or sherpa-onnx missing); frames are still in", out)


if __name__ == "__main__":
    main()
