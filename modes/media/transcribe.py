#!/usr/bin/env python3
"""Offline speech-to-text via sherpa-onnx. Language-aware model choice, VAD
segmentation, resumable. Writes .srt + timestamped .txt per input file.

  python transcribe.py --lang th --out ./transcripts audio1.mp3 audio2.mp3
  python transcribe.py --lang en --out ./transcripts talk.m4a
  python transcribe.py --list-models
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tarfile
import time
import urllib.request
import wave

import numpy as np
import sherpa_onnx

CACHE = os.path.join(os.path.expanduser("~"), ".cache", "sherpa-onnx")
BASE = "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/"
VAD_URL = BASE + "silero_vad.onnx"

# Language -> model. Dedicated models beat Whisper where they exist.
MODELS = {
    "thai-zipformer": {
        "archive": "sherpa-onnx-zipformer-thai-2024-06-20",
        "kind": "transducer",
        "encoder": "encoder-epoch-12-avg-5.onnx",
        "decoder": "decoder-epoch-12-avg-5.onnx",
        "joiner": "joiner-epoch-12-avg-5.onnx",
        "tokens": "tokens.txt",
        "note": "Thai only. Fast (RTF ~0.04) and far better on Thai than any Whisper build.",
    },
    "whisper-small": {
        "archive": "sherpa-onnx-whisper-small",
        "kind": "whisper",
        "encoder": "small-encoder.onnx",
        "decoder": "small-decoder.onnx",
        "tokens": "small-tokens.txt",
        "note": "99 languages. fp32 (int8 also inside archive). RTF ~0.8.",
    },
    "whisper-turbo": {
        "archive": "sherpa-onnx-whisper-turbo",
        "kind": "whisper",
        "encoder": "turbo-encoder.int8.onnx",
        "decoder": "turbo-decoder.int8.onnx",
        "tokens": "turbo-tokens.txt",
        "note": "large-v3-turbo, int8 ONLY. Great English. BROKEN on Thai (repetition loops).",
    },
    "whisper-large-v3": {
        "archive": "sherpa-onnx-whisper-large-v3",
        "kind": "whisper",
        "encoder": "large-v3-encoder.int8.onnx",
        "decoder": "large-v3-decoder.int8.onnx",
        "tokens": "large-v3-tokens.txt",
        "note": "Best multilingual accuracy, slowest. int8 only.",
    },
}

LANG_DEFAULT = {"th": "thai-zipformer"}
WHISPER_MAX = 28.0  # whisper hard-truncates windows longer than 30s


def log(m):
    print(f"[{time.strftime('%H:%M:%S')}] {m}", flush=True)


def find_ffmpeg(name="ffmpeg"):
    exe = shutil.which(name)
    if exe:
        return exe
    root = os.path.join(os.environ.get("LOCALAPPDATA", ""), "Microsoft", "WinGet", "Packages")
    for dirpath, _, files in os.walk(root):
        if name + ".exe" in files:
            return os.path.join(dirpath, name + ".exe")
    try:  # cloud sandbox without ffmpeg: pip install imageio-ffmpeg ships a static binary
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        pass
    sys.exit(f"{name} not found. Install with: winget install --id Gyan.FFmpeg -e")


def fetch(url, dest):
    log(f"downloading {os.path.basename(url)} ...")
    tmp = dest + ".part"
    with urllib.request.urlopen(url) as r, open(tmp, "wb") as f:
        shutil.copyfileobj(r, f)
    os.replace(tmp, dest)


def ensure_model(key):
    spec = MODELS[key]
    d = os.path.join(CACHE, spec["archive"])
    if not os.path.isdir(d):
        os.makedirs(CACHE, exist_ok=True)
        tb = d + ".tar.bz2"
        fetch(BASE + spec["archive"] + ".tar.bz2", tb)
        log("extracting ...")
        with tarfile.open(tb, "r:bz2") as t:
            t.extractall(CACHE, filter="data")
        os.remove(tb)
    for f in ("encoder", "decoder", "joiner", "tokens"):
        if f in spec and not os.path.exists(os.path.join(d, spec[f])):
            sys.exit(f"missing {spec[f]} in {d} -- check asset names against the releases API")
    return d


def ensure_vad():
    p = os.path.join(CACHE, "silero_vad.onnx")
    if not os.path.exists(p):
        os.makedirs(CACHE, exist_ok=True)
        fetch(VAD_URL, p)
    return p


def to_wav(src, dst, ffmpeg):
    subprocess.run(
        [ffmpeg, "-y", "-v", "error", "-i", src, "-ac", "1", "-ar", "16000",
         "-c:a", "pcm_s16le", dst],
        check=True,
    )


def read_wav(path):
    with wave.open(path, "rb") as w:
        assert w.getframerate() == 16000 and w.getnchannels() == 1
        raw = w.readframes(w.getnframes())
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def vad_spans(samples, vad_path, max_seg):
    cfg = sherpa_onnx.VadModelConfig()
    cfg.silero_vad.model = vad_path
    cfg.silero_vad.threshold = 0.5
    cfg.silero_vad.min_silence_duration = 0.4
    cfg.silero_vad.min_speech_duration = 0.25
    cfg.silero_vad.max_speech_duration = max_seg
    cfg.sample_rate = 16000
    vad = sherpa_onnx.VoiceActivityDetector(cfg, buffer_size_in_seconds=120)
    spans = []

    def drain():
        while not vad.empty():
            s = vad.front
            spans.append((int(s.start), int(s.start) + len(s.samples)))
            vad.pop()

    for i in range(0, len(samples), 512):
        vad.accept_waveform(samples[i : i + 512])
        drain()
    vad.flush()
    drain()
    return spans


def merge(spans, limit):
    out, cur = [], None
    lim = limit * 16000
    for a, b in spans:
        if cur is None:
            cur = [a, b]
        elif b - cur[0] <= lim:
            cur[1] = b
        else:
            out.append(tuple(cur))
            cur = [a, b]
    if cur:
        out.append(tuple(cur))
    return out


def build(key, mdir, lang, threads):
    spec = MODELS[key]
    if spec["kind"] == "transducer":
        return sherpa_onnx.OfflineRecognizer.from_transducer(
            encoder=os.path.join(mdir, spec["encoder"]),
            decoder=os.path.join(mdir, spec["decoder"]),
            joiner=os.path.join(mdir, spec["joiner"]),
            tokens=os.path.join(mdir, spec["tokens"]),
            num_threads=threads,
            decoding_method="greedy_search",
        )
    return sherpa_onnx.OfflineRecognizer.from_whisper(
        encoder=os.path.join(mdir, spec["encoder"]),
        decoder=os.path.join(mdir, spec["decoder"]),
        tokens=os.path.join(mdir, spec["tokens"]),
        language=lang,
        task="transcribe",
        num_threads=threads,
        decoding_method="greedy_search",
    )


def ts(sec, comma=True):
    h, m, s = int(sec // 3600), int(sec % 3600 // 60), sec % 60
    out = f"{h:02d}:{m:02d}:{s:06.3f}"
    return out.replace(".", ",") if comma else out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="*")
    ap.add_argument("--lang", default="en", help="ISO code, e.g. th, en, ja")
    ap.add_argument("--model", choices=list(MODELS), help="override language default")
    ap.add_argument("--out", default="./transcripts")
    ap.add_argument("--work", default=os.path.join(CACHE, "_work"))
    ap.add_argument("--threads", type=int, default=max(1, (os.cpu_count() or 8) // 2))
    ap.add_argument("--list-models", action="store_true")
    a = ap.parse_args()

    if a.list_models:
        for k, v in MODELS.items():
            print(f"{k:20s} {v['note']}")
        return
    if not a.inputs:
        ap.error("no input files")

    key = a.model or LANG_DEFAULT.get(a.lang, "whisper-small")
    spec = MODELS[key]
    log(f"lang={a.lang} model={key} threads={a.threads}")
    log(spec["note"])

    ffmpeg = find_ffmpeg()
    mdir = ensure_model(key)
    vp = ensure_vad()
    os.makedirs(a.out, exist_ok=True)
    os.makedirs(a.work, exist_ok=True)

    rec = build(key, mdir, a.lang, a.threads)
    log("model loaded")

    seg_cap = WHISPER_MAX if spec["kind"] == "whisper" else 20.0

    for src in a.inputs:
        stem = os.path.splitext(os.path.basename(src))[0]
        log(f"=== {stem} ===")
        wav = os.path.join(a.work, stem + ".16k.wav")
        if not os.path.exists(wav):
            to_wav(src, wav, ffmpeg)
        samples = read_wav(wav)
        log(f"{len(samples)/16000/60:.1f} min")

        sp_path = os.path.join(a.work, f"{stem}.{key}.spans.json")
        if os.path.exists(sp_path):
            spans = [tuple(x) for x in json.load(open(sp_path))]
        else:
            log("VAD ...")
            spans = merge(vad_spans(samples, vp, seg_cap), seg_cap * 0.9)
            json.dump(spans, open(sp_path, "w"))
        log(f"{len(spans)} segments")

        pg = os.path.join(a.work, f"{stem}.{key}.jsonl")
        done = {}
        if os.path.exists(pg):
            for line in open(pg, encoding="utf-8"):
                if line.strip():
                    d = json.loads(line)
                    done[d["i"]] = d
            log(f"resuming from {len(done)}/{len(spans)}")

        t0, started = time.time(), len(done)
        fp = open(pg, "a", encoding="utf-8")
        for i, (s, e) in enumerate(spans):
            if i in done:
                continue
            st = rec.create_stream()
            st.accept_waveform(16000, samples[s:e])
            rec.decode_stream(st)
            d = {"i": i, "start": s / 16000, "end": e / 16000, "text": st.result.text.strip()}
            done[i] = d
            fp.write(json.dumps(d, ensure_ascii=False) + "\n")
            fp.flush()
            n = len(done) - started
            if n % 25 == 0:
                rate = n / (time.time() - t0)
                log(f"  {len(done)}/{len(spans)} | ETA {(len(spans)-len(done))/rate/60:.1f} min")
        fp.close()

        rows = [done[i] for i in sorted(done) if done[i]["text"]]
        with open(os.path.join(a.out, stem + ".srt"), "w", encoding="utf-8") as f:
            for n, r in enumerate(rows, 1):
                f.write(f"{n}\n{ts(r['start'])} --> {ts(r['end'])}\n{r['text']}\n\n")
        with open(os.path.join(a.out, stem + ".txt"), "w", encoding="utf-8") as f:
            f.write(f"# {stem}\n# {len(samples)/16000/60:.1f} min | {key}\n\n")
            for r in rows:
                f.write(f"[{ts(r['start'], False)[:8]}] {r['text']}\n")
        log(f"wrote {stem}.srt / .txt  ({(time.time()-t0)/60:.1f} min)")

    log("ALL DONE")


if __name__ == "__main__":
    main()
