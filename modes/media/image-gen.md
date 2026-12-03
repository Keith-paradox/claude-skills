# AI generation APIs (Google Gemini + Hugging Face)

Keys live in the repo's `.env` (gitignored; never print or commit): `GEMINI_API_KEY`, `HF_TOKEN`.
Run scripts with `python -I <full path>`. Use these automatically whenever a task needs generated media or model inference. Never ask for readable text inside generated images.

## Google Gemini: `gen_image.py` (built)
`python gen_image.py "<prompt>" out.png [model]`. Default `gemini-2.5-flash-image`; also `gemini-3.1-flash-image`, `gemini-3-pro-image` (best quality).
Same key and `generateContent` endpoint also offers (no script yet, call via curl/urllib when needed): text and reasoning (`gemini-flash-latest`), image editing (send an input image plus instruction), image/video/audio/PDF understanding, structured JSON output, TTS, embeddings, Google Search grounding, code execution, Veo video and Imagen if enabled.
Status: Gemini text, vision and reasoning are FREE (tested). Image generation models are paid-only (quota 0, HTTP 429). Imagen and Veo are not on this key.

## Hugging Face: `hf.py` (built, needs `pip install huggingface_hub`)
Token `paradox-dev`, fine-grained: inference providers, endpoints, repo read/write, jobs, webhooks, collections, billing read.
| Command | Task | Default model |
|---|---|---|
| `hf.py image "p" out.png` | text to image, **FREE** via FLUX.1-schnell Space (tested, ~1024px) | FLUX.1-schnell |
| `hf.py tts "text" out.wav` | text to speech | Kokoro-82M |
| `hf.py asr in.mp3` | speech to text | whisper-large-v3 |
| `hf.py chat "p"` | LLM chat | Llama-3.3-70B-Instruct |
| `hf.py caption in.png` | image to text | BLIP large |
| `hf.py embed "t"` | embeddings | bge-small-en-v1.5 |
| `hf.py classify "t"` | text classification | distilbert sst-2 |
Also available through `InferenceClient` (extend hf.py when needed): image to image, background removal, object detection, segmentation, depth, translation, summarisation, Q&A, zero-shot classification, text to video, music/audio generation, Spaces (Gradio apps) via `gradio_client`, dataset and model downloads, uploading to the Hub, Inference Endpoints, Jobs.
Status: `image` is free (Spaces via `gradio_client`, `pip install gradio_client pillow`). The other commands use Inference Providers and need credits (HTTP 402 now). For free speech/TTS/captions use other public Spaces through `gradio_client` (e.g. `mrfakename/E2-F5-TTS` is reachable), or offline transcription (transcription.md).
