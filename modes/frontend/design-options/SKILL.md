---
name: design-options
description: Before designing or redesigning anything visual, give the user a picker of options for every decision (palette, fonts, layout, components, animations, characters/mascots, icons, imagery, copy tone, states) with live previews in the project's real look, a combined preview, phone/desktop and light/dark toggles, and a "Copy my choices" button, then build from the code they paste back. Use it whenever the user asks for a design, redesign, new screen, landing page, component set, brand look, animation style, character or mascot, or says "give me options", "show me choices", "what could this look like", even if they don't ask for a picker.
---

# design-options

The user decides faster from real previews than from descriptions, and a design built from their picks needs fewer rounds than one built from a guess. So before designing, ask what to decide, show options they can see, let them pick, then build.

## 1. Agree what to decide (always ask first)

From the request and project, list the decisions this design involves. Then add the ones they're likely to miss. Ask with **one AskUserQuestion pop-up** (multi-select, recommended items first; up to 4 questions of 4 options each). Group them:

| Group | Typical items |
|---|---|
| **Look** | colour palette · fonts (heading + body) · shape/corner radius · spacing density · light/dark default |
| **Layout & components** | page layout · navigation · buttons · inputs/forms · cards/tables · data-viz style |
| **Motion & characters** | entrance/page transitions · hover & micro-interactions · loading animation · mascot/character · illustration style |
| **Content & states** | copy tone · icon set · imagery/photo style · empty / loading / error states |

Pre-select what the request clearly needs, and mark the extras as suggestions ("you might also want: empty states, so a new user doesn't see a blank page"). After they answer, confirm the final list in one line before building.

**Big pickers get split.** More than about 12 items → rounds in this order: Look → Layout & components → Motion & characters → Content & states. Each later round previews with the earlier rounds' locked picks, so they always see their real combination.

## 2. Gather the real look (previews must look like the project)

- Project tokens: `DESIGN.md` / `PRODUCT.md`, the theme or `globals.css`, Tailwind config, existing components. For a reference site, extract with designlang ([[modes/frontend/design-extract]]). Use the project's real copy, names and data, never lorem ipsum.
- Previous locked picks in memory (e.g. an earlier round's code) are the starting point. Don't re-ask what's already locked unless they reopen it.
- **No project yet** (a brand-new idea): invent plausible, specific content (product name, audience, real-sounding headline and numbers) and label it in the picker title as placeholder content.
- **Taste memory:** read `taste.md` in this folder. It is personal and gitignored; if it does not exist yet, copy [taste.template.md](taste.template.md) to `taste.md` first. Mark options that match their tendencies `usual: true` ("Your usual" badge), but keep at least one genuinely different option per item. Their usual is a hint, not the answer.

## 3. Build the picker

Start from [assets/picker-template.html](assets/picker-template.html) (v2). It already has the neutral page, phone/desktop and light/dark toggles, "None of these, I want…" notes and the copy button, and the layout the user asked for (2026-11-17):
- **Options on the left, a sticky live preview on the right**, drawn as a real browser window (true 1280×800 desktop / 390×844 phone proportions) that scrolls inside, so they never scroll back up to see a change.
- **One tab per page** (`PICKER.pages: [{ id, label, html }]`) instead of pages stacked one after another.
- **Auto-jump:** give each section `page` and `target` (a CSS selector); picking an option switches to that tab and scrolls the preview to the section it changes.
- **Transition demos:** on a tab switch the preview root gets `data-from`, `data-page` and `data-entering` (about 1.2 s), so a "page transition" decision can animate real page changes with CSS keyed on its pick.
- The preview scales with CSS `zoom`, so sticky sections and scroll-driven animations (`animation-timeline: view()` / `scroll()`) work for cinematic-scroll demos.
- **Notes everywhere:** every item has its own always-on note box (separate from "None of these"), so the user can pick an option *and* qualify it. "Copy my choices" first opens a short "Anything else to add?" box for a general note. Both go into the copied text (`— note: …` per item, `General note: …` at the end). Read and act on every note when the code comes back.

You only fill in `PICKER` (pages, sections, options, CSS variables, preview HTML) and the project CSS/fonts. Keep project files (config, CSS, build script) next to the generated picker so a later round can reuse the building blocks and lock earlier picks into the preview.

Rules that make it useful:
- **The chrome stays plain** (system font, greys). Only the previews carry the project's look, so the picker never biases their choice.
- **3 options per item, up to 5 for big decisions** (palette, fonts, layout). Make the options genuinely different from one another, not three shades of the same idea.
- **Descriptions: one plain sentence, about 15 words,** saying what it is and when it fits. "Rounded 12px corners. Friendly, good for consumer apps." No jargon unless the user uses it.
- **One "Recommended" per item,** with a one-line reason tied to their product.
- **Previews are real.** Fonts render in the font, animations actually play, characters are drawn, not described. Each option previews against their current other picks, so combinations are visible. Option animations play on hover or tap (the template pauses them otherwise) so the page stays calm; the combined preview plays. Reduced-motion settings are respected.
- **Readability is shown, not claimed.** Set `--text`/`--bg` (and `--on-brand`/`--brand` for buttons) on palette options, and the template adds a WCAG contrast badge per option ("Text 12.3:1 pass"). Don't recommend an option that fails 4.5:1 for body text.
- **Codes are short and stable** (`P1`, `F2`, `M3`) and the copy text includes both the code line and a readable list, plus any notes.
- Anti-slop and impeccable rules apply to every preview.

**Where it opens:** in the claude.ai / desktop app, create it as an **HTML artifact**. In Claude Code (no artifact tool), save the same file to `Downloads/<project>-design-options.html`, open it in the browser, and say that's what happened. If a web font is blocked inside the artifact sandbox, say which one and what fallback it shows.

## 4. When the code comes back

1. Map each code through the `PICKER` sections and repeat the picks back in plain words. Flag clashes (e.g. a dense layout with a large type scale).
2. **Lock the picks in memory** (one project memory: what was chosen, the code, where the picker file lives), and **update `taste.md`**: add a lock-log line and adjust the tendency rows the picks support or contradict.
3. **Offer the next step** in one pop-up: write a `DESIGN.md` (tokens, fonts, component specs) · a round 2 that narrows the items they marked "none of these" or felt unsure about · implement now.

## Example (one section, filled in)

```js
{ id: "F", name: "Fonts", why: "Sets the voice of every screen.", options: [
  { code: "F1", label: "IBM Plex Sans", desc: "Technical and clear. Good for dense finance dashboards.", recommended: true,
    reason: "Your tables are dense; Plex stays readable small.", vars: { "--font-head": "'IBM Plex Sans'", "--font-body": "'IBM Plex Sans'" } },
  { code: "F2", label: "Inter + Fraunces", desc: "Modern body with a warm serif headline. Feels premium.", vars: { "--font-head": "'Fraunces'", "--font-body": "'Inter'" } },
  { code: "F3", label: "Geist", desc: "Clean, neutral, developer-tool feel.", vars: { "--font-head": "'Geist'", "--font-body": "'Geist'" } } ] }
```
