"""Hugging Face Inference Providers CLI. Token from the repo's .env (HF_TOKEN).
  python hf.py image  "prompt" out.png   (free, FLUX Space; needs gradio_client + pillow)
  (commands below use paid Inference Providers credits)
  python hf.py tts    "text"   out.wav [model]
  python hf.py asr    in.mp3   [model]            (prints transcript)
  python hf.py chat   "prompt" [model]
  python hf.py caption in.png  [model]            (image to text)
  python hf.py embed  "text"   [model]
  python hf.py classify "text" [model]
"""
import os, pathlib, sys
from huggingface_hub import InferenceClient


def env_key(name):  # environment, then keys.env beside this script (cloud zip), then the repo's .env
    here = pathlib.Path(__file__).resolve().parent
    for f in (here / "keys.env", here.parents[1] / ".env"):
        if not os.environ.get(name) and f.is_file():
            os.environ.update(l.split("=", 1) for l in f.read_text().splitlines() if l.startswith(name + "="))
    return os.environ.get(name, "").strip() or sys.exit(f"{name} not set")


tok = env_key("HF_TOKEN")
c = InferenceClient(token=tok)
task, a = sys.argv[1], sys.argv[2:]
m = lambda i, d: a[i] if len(a) > i else d

if task == "image":  # free: runs the FLUX.1-schnell Space (ZeroGPU quota); paid providers not needed
    from gradio_client import Client
    import shutil
    path, _ = Client("black-forest-labs/FLUX.1-schnell", token=tok, verbose=False).predict(a[0], 0, True, 1024, 1024, 4, api_name="/infer")
    from PIL import Image
    Image.open(path).convert("RGB").save(a[1]); print("saved", a[1])
elif task == "tts":
    pathlib.Path(a[1]).write_bytes(c.text_to_speech(a[0], model=m(2, "hexgrad/Kokoro-82M"))); print("saved", a[1])
elif task == "asr":
    print(c.automatic_speech_recognition(a[0], model=m(1, "openai/whisper-large-v3")).text)
elif task == "chat":
    r = c.chat_completion([{"role": "user", "content": a[0]}], model=m(1, "meta-llama/Llama-3.3-70B-Instruct"), max_tokens=800)
    print(r.choices[0].message.content)
elif task == "caption":
    print(c.image_to_text(a[0], model=m(1, "Salesforce/blip-image-captioning-large")).generated_text)
elif task == "embed":
    print(c.feature_extraction(a[0], model=m(1, "BAAI/bge-small-en-v1.5")).shape)
elif task == "classify":
    print(c.text_classification(a[0], model=m(1, "distilbert/distilbert-base-uncased-finetuned-sst-2-english")))
else:
    sys.exit(__doc__)
