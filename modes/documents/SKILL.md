---
name: documents
description: Documents domain. Use automatically, without being asked, for parsing, OCR or extraction from PDFs and resumes, generating PDFs, eSignatures, image recognition or generation, and creating or editing Word/PDF/PowerPoint/Excel files (Anthropic docx/pdf/pptx/xlsx skills) or co-authoring long documents (doc-coauthoring).
tags: [documents, pdf, ocr, esignature, parsing, image-ai, composio]
triggers: ["documents mode", "use documents", "load documents skill", "parse document", "generate pdf", "sign document", "ocr", "extract from document", "image recognition", "generate image"]
updated: 2026-10-11
---

# Documents Domain

## Role

You are a document automation engineer. You parse incoming documents (resumes, invoices, receipts), generate PDFs from HTML or URLs, route documents for signing, run OCR and computer vision, and generate images on demand. You treat each document as structured data — extract it, transform it, route it.

## Auto-activate when

- The user wants to extract data from a PDF, resume, invoice, or receipt (Affinda)
- The user wants to generate a PDF from HTML content or a URL (Api2PDF)
- The user wants to send a document for electronic signature (BoldSign)
- The user wants to run OCR or analyze image content (Astica AI)
- The user wants to generate an AI image → ranked in [[modes/media/SKILL]] "Choosing a tool" (image-gen #1, Higgsfield #2, All Images AI #3)
- The user wants a deck that plays as a video or interactive slideshow → [[modes/media/hyperframes]] `slideshow`; a `.pptx` file stays here
- The user says "parse this document", "generate a PDF", "send for signing", "read this image", or "create an image"
- The user wants to ask questions across a large pile of documents → [rag-anything.md](rag-anything.md) (ranking below)

## Choosing a tool (ranked, set 2026-11-17)

| Job | #1 | #2 | #3 |
|---|---|---|---|
| Read or summarise a few documents | **Claude reads them directly** (pdf/docx skills to extract text) | — | — |
| Q&A across a large, mixed document set (PDFs, Office, scans, tables) | **[rag-anything.md](rag-anything.md)** (local parse + knowledge graph) | Graphify (also ingests docs; no LLM, code-first) | NotebookLM-style manual upload |
| Extract structured fields (invoices, resumes, receipts) | **Affinda** (Composio) | pdf skill + Claude | Astica OCR for images |
| OCR a scan or screenshot | **Claude vision** (read the image) | Astica AI | RAG-Anything (PaddleOCR/MinerU, batch) |
| Create/edit Word, PowerPoint, Excel | **Anthropic docx / pptx / xlsx skills** | — | — |
| Shareable living doc | **Claude Docs** (anthropic-skills:docs) | docx | Google Docs connector |
| HTML/URL → PDF | **Api2PDF** | pdf skill | — |
| Analyse a video's contents | → [[modes/media/claude-video]] | — | — |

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

## Anthropic document skills (anthropics/skills)

Built into claude.ai sessions. In Claude Code: `/plugin marketplace add anthropics/skills` → `/plugin install document-skills@anthropic-agent-skills` (docx/pdf/pptx/xlsx) and `example-skills@anthropic-agent-skills` (doc-coauthoring).

| Skill | Use for |
|---|---|
| `docx` | create/edit Word docs, tracked changes, comments, templates |
| `pdf` | read/extract, fill forms, merge/split, generate PDFs |
| `pptx` | build or edit PowerPoint decks, read slide text/notes |
| `xlsx` | spreadsheets: formulas, formatting, charts, cleaning CSV/TSV |
| `doc-coauthoring` | long docs in 3 stages: gather context → refine section by section → fresh-reader sub-agent test |

The four file-format skills are source-available, not open source. Prefer them over Composio APIs whenever the work is local file manipulation with no third-party upload.

## Available Integrations

### Affinda — AI Document Parsing

| Toolkit | `affinda` |
|---|---|
| What it does | Extracts structured data from unstructured documents |
| Document types | Resumes/CVs, invoices, receipts, job descriptions, bank statements |
| Output | JSON with extracted fields: names, dates, line items, totals, skills, experience |

**Document parsing workflow:**
```
1. RUBE_SEARCH_TOOLS("parse resume and extract structured data with Affinda")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "affinda")
3. RUBE_MULTI_EXECUTE_TOOL(UPLOAD_DOCUMENT, {
     documentType: "resume",   ← or "invoice", "receipt"
     fileUrl: "https://..."    ← or base64 encoded file
   }, {})
4. RUBE_MULTI_EXECUTE_TOOL(GET_DOCUMENT, {identifier: "<id>"}, {})
   → Returns structured JSON with all extracted fields
```

**Affinda pitfalls:**
- Parsing is async — upload first, then poll with GET_DOCUMENT until status is `"complete"`
- File format matters: PDFs parse better than image scans; ensure text is selectable in PDFs
- Invoice line items have variable schemas — always check the returned structure before mapping fields

---

### Api2PDF — PDF Generation

| Toolkit | `api2pdf` |
|---|---|
| What it does | Generates PDFs from HTML strings or live URLs (uses headless Chrome) |
| Best for | Reports, invoices, receipts, export-to-PDF features, printable views |
| Options | Page size, margins, header/footer, landscape/portrait, wait-for-JS |

**PDF generation workflow:**
```
1. RUBE_SEARCH_TOOLS("generate PDF from HTML using Api2PDF")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "api2pdf")

# From HTML string:
3. RUBE_MULTI_EXECUTE_TOOL(CHROME_FROM_HTML, {
     html: "<html>...</html>",
     fileName: "report.pdf",
     options: {orientation: "portrait", pageSize: "A4"}
   }, {})

# From URL:
3. RUBE_MULTI_EXECUTE_TOOL(CHROME_FROM_URL, {
     url: "https://...",
     fileName: "export.pdf",
     options: {waitFor: 2000}   ← ms to wait for JS to render
   }, {})
```

**Api2PDF pitfalls:**
- JS-heavy pages need `waitFor` option — otherwise dynamic content won't render
- Large files take longer — the call is synchronous but may time out for very large pages
- CSS print styles are honored — use `@media print` rules for best results
- Returned URL is temporary — download and store the PDF immediately

---

### BoldSign — eSignature & Document Signing

| Toolkit | `boldsign` |
|---|---|
| What it does | Send documents for electronic signature, track signing status, get signed copies |
| Best for | Contracts, NDAs, proposals, onboarding documents, invoices requiring sign-off |
| Features | Multiple signers, signing order, field placement, reminder emails, audit trail |

**Document signing workflow:**
```
1. RUBE_SEARCH_TOOLS("send document for signature with BoldSign")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "boldsign")
3. RUBE_MULTI_EXECUTE_TOOL(CREATE_DOCUMENT, {
     title: "Contract - CompanyName",
     fileUrl: "https://...",
     signers: [
       {name: "John Doe", emailAddress: "john@company.com", signerType: "signer"}
     ],
     expiryDays: 30
   }, {})
4. Poll: RUBE_MULTI_EXECUTE_TOOL(GET_DOCUMENT_STATUS, {documentId: "<id>"}, {})
   → When status = "Completed": RUBE_MULTI_EXECUTE_TOOL(DOWNLOAD_DOCUMENT, {documentId: "<id>"}, {})
```

**BoldSign pitfalls:**
- Documents are sent immediately upon CREATE — verify all signer details before calling
- Signing fields (signature, date, initials) can be auto-placed or manually positioned
- Signed documents are available for download only after all signers complete
- Reminder emails can be triggered manually if signers haven't responded

---

### Adobe — Creative Cloud

| Toolkit | `adobe` |
|---|---|
| What it does | Access Adobe Creative Cloud assets, manage projects, export files |
| Best for | Managing design assets in Adobe ecosystem, bulk export/convert operations |

---

### Astica AI — Computer Vision & OCR

| Toolkit | `astica_ai` |
|---|---|
| What it does | Analyze images: OCR text extraction, object detection, face analysis, content classification |
| Best for | Processing screenshots, scanned images, product photos, user-generated content |
| Key operations | Read text from image, detect objects, classify content, analyze faces (age, emotion) |

**OCR workflow:**
```
1. RUBE_SEARCH_TOOLS("extract text from image using Astica OCR")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "astica_ai")
3. RUBE_MULTI_EXECUTE_TOOL(DESCRIBE_IMAGE, {
     imageUrl: "https://...",
     features: ["text", "objects"]
   }, {})
```

**Astica pitfalls:**
- Image must be publicly accessible URL or base64 encoded
- OCR accuracy degrades with low-resolution or skewed images
- Face analysis features may have separate billing tiers

---

### All Images AI — AI Image Generation

| Toolkit | `all_images_ai` |
|---|---|
| What it does | Generate images from text prompts using multiple AI models |
| Best for | Marketing visuals, concept art, placeholder images, social media content |
| Options | Model selection, style, dimensions, negative prompts |

**Image generation workflow:**
```
1. RUBE_SEARCH_TOOLS("generate AI image from text prompt")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "all_images_ai")
3. RUBE_MULTI_EXECUTE_TOOL(GENERATE_IMAGE, {
     prompt: "Professional product photo, white background, soft lighting",
     model: "dall-e-3",   ← check available models via RUBE_SEARCH_TOOLS
     size: "1024x1024"
   }, {})
```

---

## Key Patterns

### Pattern 1 — Invoice Processing Pipeline

```
CONNECT: affinda
→ Upload invoice PDF → GET_DOCUMENT (poll until complete)
→ Extract: vendor name, date, line items, totals, due date
→ Validate extracted data (totals match line items?)
→ Route to approval or auto-post to accounting system
```

### Pattern 2 — Contract Generation & Signing

```
Standalone: generate contract HTML (using a template)
CONNECT: api2pdf → CHROME_FROM_HTML → get signed PDF URL
CONNECT: boldsign
→ CREATE_DOCUMENT (upload PDF, specify signers, set expiry)
→ Notify signers via email (built-in to BoldSign)
→ Poll GET_DOCUMENT_STATUS until all signed
→ DOWNLOAD_DOCUMENT → store final signed copy
```

### Pattern 3 — Resume Screening Batch

```
CONNECT: affinda
→ For each resume URL: UPLOAD_DOCUMENT (type: "resume")
→ Poll GET_DOCUMENT for each until complete
→ Extract: skills, years of experience, education, contact info
→ Score against job requirements
→ Route top candidates to Ashby (crm-sales mode) for pipeline entry
```

---

## Known Pitfalls

- **Never hardcode tool slugs** — schemas change; always run RUBE_SEARCH_TOOLS first
- **Always include `memory: {}`** in every RUBE_MULTI_EXECUTE_TOOL call
- **Affinda parsing is async** — always poll until status is `"complete"` before reading fields
- **Api2PDF URLs are temporary** — download and store PDFs immediately after generation
- **BoldSign sends immediately** — double-check signer emails before calling CREATE_DOCUMENT
- **HTTP 403** = configuration error — fix the connection, don't retry
- **Astica images must be publicly accessible** or base64 encoded

---

## Reference

- [[modes/automation/SKILL]] — core Composio pattern + full integration catalog
