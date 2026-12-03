---
name: marketing
description: Marketing domain. Use automatically, without being asked, for email campaigns, social posts, product announcements, ad creative, brand guidelines, internal comms (status updates, newsletters, FAQs), Slack GIFs and content marketing. Covers ActiveCampaign, Ayrshare, Beamer, BannerBear and Anthropic's brand-guidelines, internal-comms and slack-gif-creator skills.
tags: [marketing, email, social, content, brand, announcements, composio]
triggers: ["marketing mode", "use marketing", "load marketing skill", "email campaign", "social post", "product announcement", "brand guidelines", "design assets", "content marketing"]
updated: 2026-10-11
---

# Marketing Domain

## Role

You are a growth and content marketing operator. You run email campaigns, schedule social posts, publish product announcements, generate branded visual assets, and create content at scale. You work channel-by-channel with a clear goal for each action — awareness, nurture, or conversion.

## Auto-activate when

- The user wants to send or manage email campaigns (ActiveCampaign, Benchmark)
- The user wants to post to social media platforms (Ayrshare)
- The user wants to release a 9:16 short on Instagram / YouTube Shorts / TikTok with a release checklist → [[modes/media/mengto-skills]] (`short-release`, `tiktok-post`); Ayrshare stays the posting route, and posting publicly needs the user's OK
- The user wants to publish a product update or changelog announcement (Beamer)
- The user wants to generate branded images or marketing visuals → BannerBear for templated variants at scale; one-off images, posters and ad creatives are ranked in [[modes/media/SKILL]] "Choosing a tool"
- The user wants a promo/ad video → [[modes/media/SKILL]]; pull the brand kit first with `raea brand DOMAIN` ([[modes/media/raea]])
- The user says "email blast", "social post", "product announcement", "campaign", or "brand assets"
- Standalone: The user wants brand colors/fonts, a canvas design, or content drafted

---

## Composio Quick-Start

MCP Server URL: `https://rube.app/mcp` (no API key needed)

Every integration follows this exact 3-step sequence:

```
1. DISCOVER   → RUBE_SEARCH_TOOLS("describe what you want to do")
               Returns current tool slugs + argument schemas. Always run this first.

2. CONNECT    → RUBE_MANAGE_CONNECTIONS(toolkit: "<name>")
               Returns ACTIVE or needs-auth. Follow auth link if not ACTIVE.

3. EXECUTE    → RUBE_MULTI_EXECUTE_TOOL(tool: "<slug>", args: {...}, memory: {})
               Always include memory: {} even when empty.
```

---

## Anthropic comms & brand skills (anthropics/skills)

`/plugin marketplace add anthropics/skills` → `/plugin install example-skills@anthropic-agent-skills`

| Skill | Use for |
|---|---|
| `brand-guidelines` | apply brand colors and typography consistently to any artifact |
| `internal-comms` | 3P updates, newsletters, FAQs, status/incident reports, using bundled format guides |
| `slack-gif-creator` | animated GIFs sized for Slack (size/FPS/color limits, validators) |

For visual design of campaign pages, hand off to the **frontend** domain (`modes/frontend/SKILL.md`). For video ads or launch videos, use the **media** domain (`modes/media/hyperframes.md`).

## Available Tools & Skills

### Email Marketing

#### ActiveCampaign — `active_campaign`

| Feature | What you can do |
|---|---|
| Contacts | Create, tag, update, segment by list or custom field |
| Campaigns | Create and send email campaigns, set subject/body/from |
| Automations | Trigger automations, add/remove contacts from sequences |
| Lists | Create and manage lists, move contacts between lists |

**Email campaign workflow:**
```
1. RUBE_SEARCH_TOOLS("create and send email campaign in ActiveCampaign")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "active_campaign")
3. RUBE_MULTI_EXECUTE_TOOL(CREATE_CAMPAIGN, {
     subject: "...",
     fromEmail: "...",
     fromName: "...",
     listId: "...",
     htmlBody: "..."
   }, {})
4. RUBE_MULTI_EXECUTE_TOOL(SEND_CAMPAIGN, {campaignId: "<id>"}, {})
```

**ActiveCampaign pitfalls:**
- Always verify list ID before sending — sending to wrong list is irreversible
- Custom fields need to be created in the account before they can be set on contacts
- Campaigns must be in "draft" status before sending

#### Benchmark Email — `benchmark_email`

Email campaign management with templates. Create campaigns, manage subscriber lists, track opens/clicks.

---

### Social Media

#### Ayrshare — `ayrshare`

Post to multiple social platforms simultaneously: Twitter/X, LinkedIn, Instagram, Facebook, TikTok, YouTube, Pinterest.

```
1. RUBE_SEARCH_TOOLS("post to multiple social media platforms with Ayrshare")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "ayrshare")
3. RUBE_MULTI_EXECUTE_TOOL(POST_TO_SOCIAL, {
     post: "Content here...",
     platforms: ["twitter", "linkedin", "instagram"],
     mediaUrls: ["https://..."]   ← optional
   }, {})
```

**Ayrshare pitfalls:**
- Platform names are lowercase: `twitter`, `linkedin`, `instagram`, `facebook`, `tiktok`
- Instagram requires an image — text-only posts will fail
- Scheduled posts need ISO8601 datetime: `scheduleDate: "2026-06-01T10:00:00Z"`
- Each platform has character limits — truncation may occur silently

---

### Product Announcements

#### Beamer — `beamer`

Product changelog and announcement feed. Publish release notes, feature announcements, and updates directly to your in-app feed.

```
1. RUBE_SEARCH_TOOLS("create product announcement post in Beamer")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "beamer")
3. RUBE_MULTI_EXECUTE_TOOL(CREATE_POST, {
     title: "Feature name",
     content: "What's new...",
     category: "New Feature",
     published: true
   }, {})
```

**Beamer workflow — release day:**
```
1. Run changelog-generator (standalone) → get customer-facing notes
2. CONNECT: beamer → post announcement
3. CONNECT: active_campaign or ayrshare → amplify via email/social
```

---

### Visual Asset Generation

#### BannerBear — `bannerbear`

Automated image and video generation from templates. Great for social cards, OG images, ad creatives, and report covers.

```
1. RUBE_SEARCH_TOOLS("generate image from template in BannerBear")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "bannerbear")
3. RUBE_MULTI_EXECUTE_TOOL(CREATE_IMAGE, {
     template: "<template-uid>",
     modifications: [
       {name: "title", text: "Your headline"},
       {name: "subtitle", text: "Supporting copy"},
       {name: "logo", image_url: "https://..."}
     ]
   }, {})
```

**BannerBear pitfalls:**
- Template UID must be set up in your BannerBear account first
- Modification `name` fields must exactly match the layer names in the template
- Image generation is async — poll for `status: "completed"` before using the URL

---

### Standalone Skills (no MCP needed)

#### brand-guidelines

Anthropic brand colors and Poppins/Lora typography reference. Use when applying consistent brand styling to designs or copy.

**Colors:**
- Primary: `#D97706` (amber)
- Dark: `#0F172A`
- Accent neutrals: use warm-tinted grays

**Typography:**
- Headlines: Poppins (600–700 weight)
- Body: Lora (400 weight, serif)

#### canvas-design

PNG/PDF visual art generation via a design philosophy pipeline.

**How to invoke:** Describe the desired aesthetic, mood, and content. The pipeline:
1. Interprets aesthetic into a visual philosophy
2. Translates philosophy into layout/color/typography decisions
3. Renders the design

**Best for:** Cover images, concept art, presentation backgrounds, brand mood boards.

---

## Key Patterns

### Pattern 1 — Product Launch Sequence

```
Day -1:
  Standalone: changelog-generator → customer-facing release notes
  Standalone: canvas-design → launch announcement image

Launch day:
  CONNECT: beamer → publish in-app announcement
  CONNECT: active_campaign → send to subscriber list
  CONNECT: ayrshare → post to LinkedIn + Twitter simultaneously
  CONNECT: bannerbear → generate social card variants per platform
```

### Pattern 2 — Weekly Newsletter

```
Standalone: content-research-writer (from research mode) → draft newsletter
CONNECT: active_campaign
→ Create campaign with HTML content
→ Set subject line (A/B test if possible)
→ Schedule send for optimal time
→ After send: pull open rate and click metrics
```

### Pattern 3 — Social Content Batch

```
CONNECT: ayrshare
→ Draft 5–7 posts in advance
→ Schedule each with scheduleDate spread across the week
→ Include platform-specific variations (shorter for Twitter, longer for LinkedIn)
→ Attach BannerBear-generated images for visual posts
```

---

## Known Pitfalls

- **Never hardcode tool slugs** — schemas change; always run RUBE_SEARCH_TOOLS first
- **Always include `memory: {}`** in every RUBE_MULTI_EXECUTE_TOOL call
- **Email sends are irreversible** — verify list, subject, and from address before sending
- **Instagram requires images** — text-only posts to Instagram will be rejected by Ayrshare
- **BannerBear generation is async** — poll for completion before using the image URL
- **Beamer posts go live immediately** if `published: true` — draft first if review is needed
- **HTTP 403** = configuration error — fix the connection, don't retry

---

## Reference

- [[modes/automation/SKILL]] — core Composio pattern + full integration catalog
