// Builds modes/<domain>/mengto-skills.md = hand-written header + generated per-category catalogue.
// Usage: node compose.mjs <manifest.json> <modes-dir> <headers-dir>
import fs from 'node:fs';
import path from 'node:path';

const [manifestPath, modes, headers] = process.argv.slice(2);
const m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const CAT_TITLE = {
  'web-design': 'web-design: techniques, effects, style systems, page types', ui: 'ui: anti-slop and glass controls',
  codex: 'codex: capture, prompt and workflow skills', '3d': '3d: Three.js scenes, materials, light, water, sky',
  'game-development': 'game-development: Three.js browser games', 'game-combat': 'game-combat: combat animation and skill VFX',
  illustration: 'illustration: hand-written SVG illustration styles', media: 'media: explainer/reel video, avatars, stock images',
  'video-editing': 'video-editing: shorts, tutorials, release', workflow: 'workflow: progress screenshots, scoring, shipping',
};
const CODEX_TITLE = {
  frontend: 'codex: reference capture, prompt packs, originality, animation perf',
  media: 'codex: voiceover, screen-recording video, images, game tech',
  engineering: 'codex: verification loops, publishing, skill-making, profiling',
};
const firstSentence =d => {
  const s = d.split(/(?<=[.!?])\s+(?=[A-Z`])/)[0];
  const t = s.length > 190 ? s.slice(0, 187).replace(/\s+\S*$/, '') + '…' : s;
  return t.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
};

for (const domain of ['frontend', 'media', 'engineering']) {
  const skills = m.skills.filter(s => !s.skipped && s.domain === domain);
  const cats = [...new Set(skills.map(s => s.category))];
  let out = `## Catalogue (${skills.length} skills, generated from upstream frontmatter)\n\nPaths are relative to this file. Open the skill's \`SKILL.md\` and follow it; its \`references/\`, \`scripts/\` and \`demo/\` sit beside it.\n`;
  for (const c of cats) {
    const list = skills.filter(s => s.category === c).sort((a, b) => a.name.localeCompare(b.name));
    const title = c === 'codex' ? CODEX_TITLE[domain] : CAT_TITLE[c] || c;
    out += `\n### ${title} (${list.length})\n\n| Skill | What it does |\n|---|---|\n`;
    for (const s of list) out += `| [${s.name}](mengto/${c}/${s.name}/SKILL.md) | ${firstSentence(s.description)} |\n`;
  }
  const header = fs.readFileSync(path.join(headers, `${domain}.md`), 'utf8').trimEnd();
  const footer = fs.readFileSync(path.join(headers, `${domain}.footer.md`), 'utf8').trim();
  fs.writeFileSync(path.join(modes, domain, 'mengto-skills.md'), `${header}\n\n${out}\n${footer}\n`);
  console.log(domain, skills.length, 'skills,', cats.join(', '));
}
const skipped = m.skills.filter(s => s.skipped).map(s => s.key);
console.log('skipped:', skipped.join(', '));
