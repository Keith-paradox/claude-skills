## Pitfalls

- Many skills assume Codex tools (in-app browser, Sites, built-in image gen) and macOS paths. Translate before running a script; read a script before running it.
- `demo/` folders lost their images and bundled `three.min.js`: a demo page may need its three.js `<script>` pointed at a CDN before it renders.
- Style-system skills impose a full look. Offer them as picker options; anti-slop and impeccable bans still apply (take the stricter rule).
- Upstream changes daily. Update by re-running the ingest (see `mengto/NOTICE.md`); never edit vendored files in place.

