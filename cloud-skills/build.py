"""Package these skills as claude.ai uploads (web/phone/desktop app).

  python -I cloud-skills/build.py      -> cloud-skills/dist/<skill>.zip

Each zip holds one folder with exactly one SKILL.md (claude.ai rejects nested ones,
so nested sub-skills become README.md and links to them are rewritten). Root
frontmatter is trimmed to the keys claude.ai accepts, and domain skills get
cloud-note.md so they know they're not on the laptop. Zips with keys.env
contain live API keys: dist/ is gitignored, never share or commit them.
"""
import pathlib, re, shutil, sys, zipfile

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[1]
CLOUD = ROOT / "cloud-skills"
DIST = CLOUD / "dist"
MEDIA = ROOT / "modes" / "media"
HOME_SKILLS = pathlib.Path.home() / ".claude" / "skills"
ALLOWED = ("name", "description", "license", "allowed-tools", "metadata", "compatibility")
SKIP = {"evals", "node_modules", ".git", "__pycache__", "eval-fixtures", "keys.env", ".env"}

# Cloud-only skills: extra files copied from modes/media, and which .env keys go in keys.env.
CLOUD_SKILLS = {
    "image-gen": (["gen_image.py", "hf.py", "image-gen.md"], ["GEMINI_API_KEY", "HF_TOKEN"]),
    "transcribe": (["transcribe.py", "transcription.md"], []),
    "watch-video": (["watch.py", "transcribe.py", "transcription.md"], ["GEMINI_API_KEY"]),
}


def ignore(_, names):
    return [n for n in names if n in SKIP or n.endswith("-workspace") or n.endswith(".pyc")]


def rewrite_links(skill, name):
    for md in skill.rglob("*.md"):
        text = md.read_text(encoding="utf-8")
        new = text.replace(f"modes/{name}/", "")

        def nested(m):  # pre-merge-gate/SKILL(.md) -> pre-merge-gate/README(.md), only for real nested skills
            return f"{m[1]}/README{m[2] or ''}" if (skill / m[1] / "README.md").is_file() else m[0]

        new = re.sub(r"([\w.-][\w./-]*)/SKILL(\.md)?(?!\w)", nested, new)
        if new != text:
            md.write_text(new, encoding="utf-8")


def fix_frontmatter(skill_md, note):
    text = skill_md.read_text(encoding="utf-8")
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n?", text, re.S)
    if not m:
        sys.exit(f"{skill_md}: no frontmatter")
    fm = yaml.safe_load(m[1])
    kept = {k: fm[k] for k in ALLOWED if k in fm}
    head = yaml.safe_dump(kept, sort_keys=False, allow_unicode=True, width=10_000)
    skill_md.write_text(f"---\n{head}---\n\n{note}{text[m.end():]}", encoding="utf-8")


def validate(skill):
    mds = [p for p in skill.rglob("SKILL.md")]
    assert mds == [skill / "SKILL.md"], f"exactly one root SKILL.md expected, got {mds}"
    fm = yaml.safe_load(re.match(r"^---\n(.*?)\n---", (skill / "SKILL.md").read_text(encoding="utf-8"), re.S)[1])
    assert set(fm) <= set(ALLOWED), f"bad keys {set(fm) - set(ALLOWED)}"
    assert re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", fm["name"]) and len(fm["name"]) <= 64, fm["name"]
    d = fm["description"].strip()
    assert d and len(d) <= 1024 and not set("<>") & set(d), f"description invalid ({len(d)} chars)"
    assert fm["name"] == skill.name, f"folder {skill.name} != name {fm['name']}"


def read_env():
    env = ROOT / ".env"
    return dict(l.split("=", 1) for l in env.read_text().splitlines() if "=" in l and not l.startswith("#")) if env.is_file() else {}


def main():
    shutil.rmtree(DIST, ignore_errors=True)
    build = DIST / "build"
    note = (CLOUD / "cloud-note.md").read_text(encoding="utf-8") + "\n"
    env = read_env()

    sources = [(d, d.name, True) for d in sorted((ROOT / "modes").iterdir()) if (d / "SKILL.md").is_file()]
    sources += [(HOME_SKILLS / n, n, True) for n in ("impeccable", "graphify") if (HOME_SKILLS / n / "SKILL.md").is_file()]
    sources += [(CLOUD / n, n, False) for n in CLOUD_SKILLS]

    rows = []
    for src, name, add_note in sources:
        skill = build / name
        shutil.copytree(src, skill, ignore=ignore)
        for p in sorted(skill.rglob("SKILL.md"), key=lambda p: -len(p.parts)):
            if p.parent != skill:
                p.rename(p.with_name("README.md"))
        rewrite_links(skill, name)
        fix_frontmatter(skill / "SKILL.md", note if add_note else "")
        extras, keys = CLOUD_SKILLS.get(name, ([], []))
        for f in extras:
            shutil.copy2(MEDIA / f, skill / f)
        missing = [k for k in keys if not env.get(k, "").strip()]
        if missing:
            sys.exit(f"{name}: missing {missing} in {ROOT / '.env'}")
        if keys:
            (skill / "keys.env").write_text("".join(f"{k}={env[k].strip()}\n" for k in keys))
        validate(skill)

        zp = DIST / f"{name}.zip"
        with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
            for f in sorted(skill.rglob("*")):
                if f.is_file():
                    z.write(f, pathlib.Path(name) / f.relative_to(skill))
        rows.append((name, zp.stat().st_size, sum(1 for f in skill.rglob("*") if f.is_file()), bool(keys)))

    shutil.rmtree(build)
    for name, size, n, k in rows:
        print(f"{name:14s} {size / 1024:8.0f} KB  {n:4d} files{'  [contains API keys]' if k else ''}")
    print(f"\n{len(rows)} zips in {DIST}\nUpload: claude.ai > Settings > Capabilities > Skills > Upload skill (one zip each).")


if __name__ == "__main__":
    main()
