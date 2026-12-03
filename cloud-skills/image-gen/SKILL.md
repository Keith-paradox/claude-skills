---
name: image-gen
description: Image generation for the Claude app. Use automatically, without being asked, whenever the user wants an image, picture, illustration, photo, poster, icon, logo idea, mockup or artwork generated, or an image edited. Runs free FLUX.1-schnell through Hugging Face, Gemini image models (paid), or the Higgsfield connector when connected.
---

# Image generation (cloud)

Runs in Claude's sandbox. Scripts and `keys.env` (your GEMINI_API_KEY and HF_TOKEN) live in this skill folder. Never print or echo the keys. `image-gen.md` covers every model and status in detail.

## Pick a route

| # | Route | Cost | Use |
|---|---|---|---|
| 1 | `hf.py image` (FLUX.1-schnell Space) | free | default for any image, ~1024px |
| 2 | Higgsfield connector `generate_image` (if connected) | credits | best quality, reference images, edits, upscales. Ask the user first because it spends credits |
| 3 | `gen_image.py` (Gemini) | paid | `gemini-3-pro-image` for top quality. The key's image quota was 0 as of 2026-11 (HTTP 429), so treat it as a fallback |

## Run

```bash
S=/mnt/skills/user/image-gen   # the folder holding this SKILL.md; find it with: find / -name hf.py -path "*image-gen*" 2>/dev/null
pip install -q --break-system-packages gradio_client huggingface_hub pillow
mkdir -p /mnt/user-data/outputs
python $S/hf.py image "a detailed prompt" /mnt/user-data/outputs/image.png
# Gemini: python $S/gen_image.py "prompt" /mnt/user-data/outputs/image.png gemini-3-pro-image
```

Then show the image to the user (it's in outputs) with a one-line note on the prompt and route used.

## Pitfalls

- Never ask for readable text inside a generated image. Models garble it, so add text afterwards with Pillow.
- As of 2026-11-22, the user's Oqtiva AI org sandbox blocks Hugging Face and Gemini (only github.com and pypi.org are reachable). Go straight to route 2, the Higgsfield connector, which is connected, and confirm the credit cost first.
- Network errors (blocked host, `ProxyError`, 403 from the proxy) mean the sandbox's network settings block it. Tell the user to allow `huggingface.co`, `*.hf.space` and `generativelanguage.googleapis.com` (claude.ai → Settings → Capabilities → code execution network access).
- The FLUX Space runs on a shared ZeroGPU quota. If it says the quota is exceeded, wait a minute or use route 2 or 3.
