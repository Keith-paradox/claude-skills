#!/usr/bin/env bash
# Links every skill domain in modes/ into ~/.claude/skills/<domain> (macOS / Linux / WSL).
# Windows: use install.ps1 instead (it makes junctions; Git Bash `ln -s` copies files, so updates would not reach Claude).
#
#   ./install.sh                  link the domains (safe to re-run; `git pull` then updates everything in place)
#   ./install.sh --with-claude-md also add the "Team skills" rules block to ~/.claude/CLAUDE.md (replaced on re-run)
#   ./install.sh --with-hook      also add the one-line skill-reminder hook to ~/.claude/settings.json (needs node)
#   ./install.sh --all            all of the above
set -euo pipefail

REPO="$(cd "$(dirname "$0")" && pwd)"
CLAUDE_DIR="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
DEST="$CLAUDE_DIR/skills"
WITH_CLAUDE_MD=0
WITH_HOOK=0
for arg in "$@"; do
  case "$arg" in
    --with-claude-md) WITH_CLAUDE_MD=1 ;;
    --with-hook) WITH_HOOK=1 ;;
    --all) WITH_CLAUDE_MD=1; WITH_HOOK=1 ;;
    -h|--help) sed -n '2,10p' "$0"; exit 0 ;;
    *) echo "unknown option: $arg (see --help)"; exit 2 ;;
  esac
done

case "$(uname -s)" in
  MINGW*|MSYS*|CYGWIN*) echo "On Windows run install.ps1 in PowerShell instead."; exit 1 ;;
esac

mkdir -p "$DEST"
for dir in "$REPO"/modes/*/; do
  name="$(basename "$dir")"
  src="${dir%/}"
  target="$DEST/$name"
  if [ -L "$target" ]; then
    if [ "$(readlink "$target")" = "$src" ]; then echo "ok      $name"; continue; fi
    echo "skip    $name: $target already links to $(readlink "$target")"; continue
  elif [ -e "$target" ]; then
    echo "skip    $name: $target exists and is not a link. Move it away, then re-run to use this repo's $name."; continue
  fi
  ln -s "$src" "$target"
  echo "linked  $name"
done

# Personal files, created once from their templates and never committed.
[ -f "$REPO/.env" ] || { cp "$REPO/.env.example" "$REPO/.env"; chmod 600 "$REPO/.env"; echo "created .env (fill in only the keys you need)"; }
taste="$REPO/modes/frontend/design-options/taste.md"
[ -f "$taste" ] || { cp "$REPO/modes/frontend/design-options/taste.template.md" "$taste"; echo "created your design taste file"; }

if [ "$WITH_CLAUDE_MD" = 1 ]; then
  md="$CLAUDE_DIR/CLAUDE.md"
  start="<!-- team-skills:start -->"; end="<!-- team-skills:end -->"
  touch "$md"
  # Drop the previous block (if any) and trailing blank lines, so re-runs don't pile up empty lines.
  awk -v s="$start" -v e="$end" '$0==s{skip=1} !skip{l[++n]=$0} $0==e{skip=0}
    END{while(n>0 && l[n]=="") n--; for(i=1;i<=n;i++) print l[i]}' "$md" > "$md.tmp" && mv "$md.tmp" "$md"
  { [ -s "$md" ] && printf '\n'; printf '%s\n' "$start"; cat "$REPO/templates/CLAUDE.md"; printf '%s\n' "$end"; } >> "$md"
  echo "updated the Team skills block in $md"
fi

if [ "$WITH_HOOK" = 1 ]; then
  if ! command -v node >/dev/null 2>&1; then
    echo "skip hook: node not found (install Node.js, then re-run with --with-hook)"
  else
    mkdir -p "$CLAUDE_DIR/hooks"
    cp "$REPO/hooks/skill-reminder.js" "$CLAUDE_DIR/hooks/team-skill-reminder.js"
    node "$REPO/hooks/merge-settings.mjs" "$CLAUDE_DIR/settings.json" "node \"$CLAUDE_DIR/hooks/team-skill-reminder.js\""
  fi
fi

echo
echo "Done. Restart Claude Code, then type / to see the domains (frontend, media, engineering, ...)."
echo "Next: install the companion plugins and CLIs you need (README, 'Companion tools')."
