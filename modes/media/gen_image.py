"""Generate an image with Gemini. Usage: python gen_image.py "prompt" out.png [model]
GEMINI_API_KEY from the environment, keys.env beside this script (cloud skill zip), or the repo's .env."""
import base64, json, os, pathlib, sys, urllib.error, urllib.request


def env_key(name):
    here = pathlib.Path(__file__).resolve().parent
    for f in (here / "keys.env", here.parents[1] / ".env"):
        if not os.environ.get(name) and f.is_file():
            os.environ.update(l.split("=", 1) for l in f.read_text().splitlines() if l.startswith(name + "="))
    return os.environ.get(name, "").strip() or sys.exit(f"{name} not set")


key = env_key("GEMINI_API_KEY")
prompt, out = sys.argv[1], pathlib.Path(sys.argv[2])
model = sys.argv[3] if len(sys.argv) > 3 else "gemini-2.5-flash-image"

req = urllib.request.Request(
    f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
    data=json.dumps({"contents": [{"parts": [{"text": prompt}]}]}).encode(),
    headers={"Content-Type": "application/json", "X-goog-api-key": key},
)
try:
    res = json.load(urllib.request.urlopen(req, timeout=120))
except urllib.error.HTTPError as e:
    sys.exit(f"HTTP {e.code}: {e.read().decode()[:500]}")

for part in res["candidates"][0]["content"]["parts"]:
    data = part.get("inlineData") or part.get("inline_data")
    if data:
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(base64.b64decode(data["data"]))
        print(f"saved {out}")
        break
else:
    sys.exit(f"no image returned: {json.dumps(res)[:500]}")
