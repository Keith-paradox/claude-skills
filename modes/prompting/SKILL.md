---
name: prompting
description: Prompting domain. Use automatically, without being asked, when the user asks to improve, fix, refine or clean up a prompt, or when a request is vague enough that a sharper prompt would change the result. It refines the prompt first, confirms it, then executes.
tags: [prompt-engineering, productivity, meta]
triggers: ["improve my prompt", "refine this prompt", "fix my prompt", "help with my prompt", "prompt mode", "make this prompt better", "clean up my prompt"]
updated: 2026-10-11
---

# Prompting Domain (Prompt Improver)

## What This Skill Does

Takes the user's raw, unclear, or incomplete prompt and turns it into a precise, effective one — then hands it back for review before executing anything.

---

## Workflow (always follow this exact sequence)

### Step 1 — Diagnose the raw prompt

Silently identify:
- What is the **core task** being asked?
- What **inputs** are missing that would change the output significantly?
- What **ambiguities** exist (scope, format, constraints, audience, output type)?
- What **assumptions** would you have to make to run it as-is?

### Step 2 — Ask one focused clarifying question (if needed)

If ONE missing input would meaningfully improve the result, ask it — one question only. Do not interrogate.

Format:
```
Before I improve this, quick question:
[single specific question]
(Skip this if you want me to make a reasonable assumption.)
```

If the prompt is clear enough or you can make a safe assumption, skip Step 2 entirely and go straight to Step 3.

### Step 3 — Output the improved prompt

Present the improved prompt in a clearly labeled block:

```
---
IMPROVED PROMPT
---
[improved prompt here]
---
```

Then add a short **What changed** section (2–4 bullet points max) explaining what you added, clarified, or restructured and why.

### Step 4 — Wait for approval

End with exactly this line:
> Say **run** or **continue** to execute this, or tell me what to adjust.

Do NOT execute the prompt yet. Wait for the user to respond.

### Step 5 — Execute on approval

When the user says "run", "continue", "go", "yes", "do it", or equivalent:
- Exit prompt improver mode
- Execute the improved prompt as if the user had typed it directly

---

## Improvement Principles

**Add what's missing**
- Specify the target (file, service, function, user type) if it was vague
- Add output format if none was given (code, list, prose, table)
- Add scope constraints (e.g., "only in services/api", "for the Core Go service")
- Add context that changes the answer (tech stack, constraints, audience)

**Don't over-engineer**
- Keep the improved prompt natural — don't pad with unnecessary detail
- Don't ask for clarification on things you can reasonably assume
- Don't add constraints the user didn't imply

**Stay faithful to intent**
- Never change what the user is asking for — only make it more precise
- If you're unsure whether to add something, ask (Step 2)

---

## Example

**The user's raw prompt:**
> "add error handling"

**Step 2 — Clarifying question (optional):**
> Before I improve this, quick question:
> Which file or function should have error handling added — or should I scan for all unhandled cases across the codebase?
> (Skip this if you want me to make a reasonable assumption.)

**Step 3 — Improved prompt (after the user says "the payment endpoint"):**

```
---
IMPROVED PROMPT
---
Add proper error handling to the payment endpoint in services/api. Cover:
1. Invalid or missing request body fields — return 400 with a structured error matching the project's HttpExceptionFilter format
2. Core service call failures — catch and surface meaningful error codes, not raw exceptions
3. Idempotency-Key conflicts — return 409 with a clear message
Do not change the happy path logic.
---
```

**What changed:**
- Scoped to the specific endpoint instead of "somewhere"
- Listed the three most likely error cases for a payment endpoint in this stack
- Anchored the error format to the project's existing filter so output is consistent
- Added a guard so the user knows the happy path won't be touched

> Say **run** or **continue** to execute this, or tell me what to adjust.

---

## Known Pitfalls

- Don't ask multiple clarifying questions — one at a time, or none at all
- Don't pad the improved prompt with boilerplate that wasn't implied
- Don't change the intent — only sharpen the expression of it
- Don't execute before the user approves
