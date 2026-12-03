## Pitfalls

- 3D here means Three.js **in a browser**. A rendered 3D video, turntable or flythrough is still raea's job.
- Paid paths (HeyGen, ElevenLabs, RunPod in `room-short-9x16`): quote first and wait for the user's yes, the same rule as Higgsfield credits.
- Fil-specific steps (assemble in Fil over MCP, Fil post nodes) have no equivalent here: assemble in HyperFrames, post through the marketing domain.
- `demo/` folders lost their images, audio, video and bundled `three.min.js`. Point a demo's three.js `<script>` at a CDN before opening it.
- Several video-editing skills describe Meng's own channel. Keep the method, swap the person, voice and room for the user's.
- Run `raea check` on any MP4 these produce, as with every video.
- Never edit vendored files in place; update by re-running the ingest (see `mengto/NOTICE.md`).

