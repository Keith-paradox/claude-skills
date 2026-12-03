// Copies MengTo/Skills into this library's domain folders. Reads/copies only; never executes upstream code.
// Usage: node ingest.mjs <upstream-repo> <skills-modes-dir> <manifest-out.json> [--dry]
import fs from 'node:fs';
import path from 'node:path';

const [src, modes, manifestOut, dryFlag] = process.argv.slice(2);
const DRY = dryFlag === '--dry';
const AS = path.join(src, 'agent-skills');

const SKIP = new Set([
  'codex/write-like-meng-on-x', 'codex/x-bookmark-quote-posts',
  'workflow/workflow-threads-manager', 'workflow/release-threeui-demo',
  'video-editing/genjutsu-scene', 'video-editing/making-of-film', 'video-editing/sponsored-tutorial-film',
]);
const CATEGORY_DOMAIN = {
  'web-design': 'frontend', ui: 'frontend',
  '3d': 'media', 'game-development': 'media', 'game-combat': 'media', illustration: 'media',
  media: 'media', 'video-editing': 'media', workflow: 'engineering',
};
const SKILL_DOMAIN = { // codex is split by what each skill produces
  'codex/video-to-superprompt': 'frontend', 'codex/html-to-interaction-prompts': 'frontend',
  'codex/stitched-full-page-capture': 'frontend', 'codex/daily-ui-inspiration-capture': 'frontend',
  'codex/build-daily-inspiration-sites': 'frontend', 'codex/audit-reference-originality': 'frontend',
  'codex/optimize-web-animations': 'frontend', 'codex/web-technique-to-skill': 'frontend',
  'codex/elevenlabs-tts': 'media', 'codex/browser-video-recording': 'media',
  'codex/codex-gpt-image-2-5-flare': 'media', 'codex/implement-fog-of-war': 'media',
  'codex/generate-reference-inspired-brand-worlds': 'media',
  'codex/iterate-until-verified': 'engineering', 'codex/audit-verify-explain-grade-5': 'engineering',
  'codex/performance-profiling': 'engineering', 'codex/publish-project-to-github': 'engineering',
  'codex/article-prompts-to-skills': 'engineering',
};
const MEDIA_EXT = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.mp4', '.webm', '.mov', '.mp3', '.wav', '.m4a', '.glb', '.gltf', '.hdr', '.exr', '.bin', '.pyc']);
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp']);
const MAX_NON_MD = 500 * 1024;

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '__pycache__' || e.name === '.DS_Store' || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p)); else if (e.isFile()) out.push(p);
  }
  return out;
}

function description(skillMd) {
  const text = fs.readFileSync(skillMd, 'utf8');
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) return '';
  const lines = fm[1].split(/\r?\n/);
  const i = lines.findIndex(l => /^description:/.test(l));
  if (i < 0) return '';
  let v = lines[i].replace(/^description:\s*/, '');
  if (/^[>|][-+]?\s*$/.test(v) || v === '') {
    v = [];
    for (let j = i + 1; j < lines.length && /^\s+/.test(lines[j]); j++) v.push(lines[j].trim());
    v = v.join(' ');
  }
  return v.replace(/^["']|["']$/g, '').replace(/\\"/g, '"').trim();
}

const manifest = { skills: [], categoryFiles: [], dropped: { media: 0, threeMin: 0, bundles: [] }, bytes: 0, files: 0 };

function copy(from, to) {
  const size = fs.statSync(from).size;
  manifest.bytes += size; manifest.files++;
  if (DRY) return;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

for (const cat of fs.readdirSync(AS)) {
  const catDir = path.join(AS, cat);
  if (!fs.statSync(catDir).isDirectory()) continue;
  for (const entry of fs.readdirSync(catDir, { withFileTypes: true })) {
    const p = path.join(catDir, entry.name);
    if (entry.isFile()) { // category README / index files
      const dom = CATEGORY_DOMAIN[cat];
      if (!dom || MEDIA_EXT.has(path.extname(entry.name).toLowerCase())) continue;
      copy(p, path.join(modes, dom, 'mengto', cat, entry.name));
      manifest.categoryFiles.push(`${dom}/mengto/${cat}/${entry.name}`);
      continue;
    }
    const key = `${cat}/${entry.name}`;
    if (!fs.existsSync(path.join(p, 'SKILL.md'))) continue;
    if (SKIP.has(key)) { manifest.skills.push({ key, skipped: true, description: description(path.join(p, 'SKILL.md')) }); continue; }
    const dom = SKILL_DOMAIN[key] || CATEGORY_DOMAIN[cat];
    if (!dom) throw new Error(`no domain for ${key}`);
    const files = walk(p);
    const mdText = files.filter(f => f.endsWith('.md')).map(f => fs.readFileSync(f, 'utf8')).join('\n');
    let kept = 0;
    for (const f of files) {
      const rel = path.relative(p, f).split(path.sep).join('/');
      const ext = path.extname(f).toLowerCase();
      const base = path.basename(f);
      // Only images that a kept .md links to; video, audio, models and binaries always stay upstream.
      if (MEDIA_EXT.has(ext) && (!IMAGE_EXT.has(ext) || !mdText.includes(base))) { manifest.dropped.media++; continue; }
      if (/^three.*\.min\.js$/.test(base)) { manifest.dropped.threeMin++; continue; }
      if (ext !== '.md' && !MEDIA_EXT.has(ext) && fs.statSync(f).size > MAX_NON_MD) { manifest.dropped.bundles.push(`${key}/${rel}`); continue; }
      copy(f, path.join(modes, dom, 'mengto', cat, entry.name, rel));
      kept++;
    }
    manifest.skills.push({ key, domain: dom, category: cat, name: entry.name, files: kept, description: description(path.join(p, 'SKILL.md')) });
  }
}

fs.writeFileSync(manifestOut, JSON.stringify(manifest, null, 2));
const by = {};
for (const s of manifest.skills) { const k = s.skipped ? 'skipped' : s.domain; by[k] = (by[k] || 0) + 1; }
console.log(JSON.stringify({ dry: DRY, perDomain: by, files: manifest.files, MB: (manifest.bytes / 1048576).toFixed(1), dropped: { media: manifest.dropped.media, threeMin: manifest.dropped.threeMin, bundles: manifest.dropped.bundles.length }, emptyDescriptions: manifest.skills.filter(s => !s.description).map(s => s.key) }, null, 1));
