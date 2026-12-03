---
name: skill-creator
domain: engineering
description: Anthropic's official skill for creating, testing, benchmarking and tuning skills, plus the team playbook for using it on this library.
source: https://github.com/anthropics/skills/tree/main/skills/skill-creator
license: Apache-2.0
updated: 2026-11-17
---

# skill-creator (make, test and tune skills)

**Installed** as `anthropic-skills:skill-creator`. Invoke it with "turn this into a skill", "improve the X skill" or "test whether X triggers".

## Everything it does, and when to pick it

| Capability | What happens | Use it when… |
|---|---|---|
| **Mine a conversation** | drafts the skill from the steps already taken in the session | a workflow just worked and you'll want it again ("turn this into a skill") |
| **Interview** | asks about triggers, inputs/outputs, edge cases, success criteria | starting from an idea, not a finished session |
| **Draft SKILL.md** | name + "pushy" description; body under 500 lines; `scripts/`, `references/`, `assets/` loaded on demand | any new skill or sub-skill |
| **Evals with a baseline** | 2–3 realistic prompts in `evals/evals.json`; parallel runs with the skill and without it (or against the old version) | the output can be checked objectively (files, numbers, formats) |
| **Grade + benchmark** | grader agent → `grading.json`; `aggregate_benchmark.py` → pass rate, time and tokens, with/without delta; analyst flags assertions that pass anyway | deciding whether a skill is worth its tokens |
| **Review viewer** | `eval-viewer/generate_review.py` serves outputs + benchmark on 127.0.0.1; your feedback goes to `feedback.json` | every iteration: the user reviews before Claude judges |
| **Blind A/B** | comparator + analyzer agents pick between two versions without knowing which is which | choosing between two rewrites |
| **Description optimisation** | 20 trigger queries (half should fire, half are near-misses) → `run_loop.py` (60/40 train/test split, 3 runs each, up to 5 rewrites) | a skill that fires too rarely or too often. **Most valuable for the 11 domain routers.** |
| **Package** | `package_skill.py` → `.skill` zip; `quick_validate.py` checks frontmatter | sharing a skill outside this library |

## Playbook

1. **Capture, don't re-explain.** When a task has gone well twice, say "turn this into a skill". It goes into the right domain folder under the library's Routing Rules (home folder, capabilities table, ranking slot). Skills must work in **any project**. The user doesn't want project-only skills.
2. **Tune the routers first.** Auto-loading depends on the domain `SKILL.md` descriptions. Run description optimisation on any router that fails to load when it should (e.g. media not loading for "make a reel").
3. **Benchmark before you add.** For a new third-party skill that overlaps a ranked tool, run 2–3 shared prompts with the skill and without it. Rank it by the benchmark, not by stars.
4. **Pressure-test discipline skills** (Ponytail-style rules) with Superpowers' `writing-skills` approach: adversarial prompts that tempt the agent to skip the rule. skill-creator has no pressure tests; Superpowers has no benchmarks. Use both.
5. **Keep workspaces out of git.** Eval runs write `<skill>-workspace/iteration-N/…`. Add `*-workspace/` to `.gitignore`.

## Windows notes (verified 2026-11-17)

- Python 3.12 (`python`), WSL Ubuntu and the `claude` CLI are all available.
- `run_eval.py` / `run_loop.py` use `select.select` on pipes, which fails under native Windows Python. **Run description optimisation inside WSL** (`wsl -d Ubuntu`, with `claude` installed there) or ask for manual trigger checks with subagents instead.
- The scripts use macOS `open` and `lsof`. Open the viewer URL by hand, and stop the server with Ctrl-C.
- Evals spawn nested `claude -p` runs on the user's normal login, so they cost tokens. A crash can leave a temporary `.claude/commands/<name>-skill-*.md` file behind; delete it.

