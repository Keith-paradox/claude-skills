// UserPromptSubmit hook: whatever this prints is added to Claude's context for the prompt.
// One line on purpose; the full rules live in ~/.claude/CLAUDE.md ("Team skills" block).
process.stdout.write(
  "Skill check: load the matching skill domain(s) without being asked and apply the always-on skills (see the Team skills block in ~/.claude/CLAUDE.md); if a library skill could do a part the user didn't ask for, offer it once in a pop-up.\n"
);
