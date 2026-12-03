---
name: session-handoff
description: Write an end-of-session or end-of-day handoff (resume list) so the next session — the user's or another agent's — can pick up in one step: what's done (with PRs/commits), exactly where in-progress work stopped and the next command, what's blocked on whom, decisions made, open questions, and a task table. Saves it to memory so it loads next time. Use it whenever the user says "wrap up", "handoff", "resume list", "where are we", "stopping for today", "continue tomorrow", before a long break or a scheduled stop, or when a session is about to end with unfinished work.
---

# session-handoff

The goal is that tomorrow's first message can be "continue" and nothing has to be rediscovered. Write it for a reader with zero memory of today: specific branch names, PR numbers, file paths, commands, and absolute dates.

## 1. Gather the facts (don't write from memory alone)

- This conversation: what the user asked for, what was finished, what was decided, what they still owe an answer on.
- Git, for every repo/worktree touched: current branch, `git status --short`, unpushed commits (`git log @{u}..` where an upstream exists), open PRs (`gh pr list --author @me --state open`), and the CI status of the most recent ones.
- Any todo list, plan file or scheduled task created in the session.
- Time: an absolute date and time with timezone. In Git Bash `TZ` can be silently ignored, so derive local time from `date -u` or PowerShell, and convert "tomorrow"/"Monday" into dates.

## 2. Write the handoff

```markdown
# Resume list: <project> — <YYYY-MM-DD HH:MM TZ>
**Resume with:** <the single first action, e.g. "merge PR #1234 once CI is green, then run live-verify on /v1/payouts">

## Done
- <item> — PR #/commit, where it's deployed or verified
## In progress (exact stop point)
- <item> — branch `x`, last step done, **next command:** `...`
## Blocked
- <item> — blocked on <person/system>, since <date>, what unblocks it
## Decisions made
- <decision> — why, who decided
## Open questions for the user
- <question> — Claude's suggestion (not decided in the session): ...
## Tasks
| # | Task | Description | Assign To | Due Date | Status |
```

Table rules (standing format): exactly those six columns in that order; carry over source issue numbers in `#` when they exist; `Assign To` defaults to the user, `Due Date` to today, `Status` to In Progress, unless the session says otherwise. Sections with nothing in them are omitted. No secrets, tokens or customer PII. Keep the session's facts and your own additions apart: anything you suggest or infer (a recommended answer, a guessed reason, a next step nobody named) is labelled as Claude's suggestion, so tomorrow's reader doesn't mistake it for something already agreed.

## 3. Save it where the next session will look

- If the project has a memory directory (Claude Code auto-memory), save as one memory file (`project_resume_list_<YYYY_MM_DD>.md`, type `project`), add a one-line pointer to `MEMORY.md`, and **replace** older resume-list memories for the same project rather than piling them up (delete the stale file and its pointer once the new one covers it).
- Otherwise write `HANDOFF.md` in the repo root and tell the user it is not committed.
- If the user wants an automatic restart, offer a scheduled reminder for the next working time (respect weekday/work-window rules in the project's CLAUDE.md or memory).

## 4. Before you finish

Push or clearly flag any unpushed branch (pushing is the user's call if they haven't asked). Show the handoff in the reply, short enough to read in 30 seconds.
