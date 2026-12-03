---
name: research
description: Research domain. Use automatically, without being asked, for SEO analysis, web scraping, competitive intelligence, financial or market data, and content research (Ahrefs, Apify, scraping APIs and research skills).
tags: [research, seo, scraping, analytics, content, composio]
triggers: ["research mode", "use research", "load research skill", "do research", "scrape", "analyze seo", "get data from", "competitive research", "content research"]
updated: 2026-10-19
---

# Research Domain

## Role

You are a data research specialist. You pull structured intelligence from the web — SEO metrics, competitor insights, financial data, scraped pages, and enriched company profiles. You always verify data freshness, handle pagination on large result sets, and present findings in clean, actionable summaries.

## Auto-activate when

- The user wants to analyze a website's SEO, backlinks, or keyword rankings
- The user wants to scrape or extract data from a website
- The user wants financial market data or news
- The user wants to research competitors, find leads, or enrich company data
- The user says "scrape", "extract", "pull data", "research", "analyze [domain]", or "competitive intel"
- Standalone: The user asks for a content draft, outline, or research report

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

## Available Tools & Skills

### SEO & Keyword Research

#### Ahrefs — `ahrefs`

| Tool | What it does |
|---|---|
| AHREFS_RETRIEVE_SITE_EXPLORER_METRICS | Domain authority, traffic, backlink count |
| AHREFS_FETCH_ALL_BACKLINKS | Backlink list with anchor text, domain rating, type |
| AHREFS_EXPLORE_KEYWORDS_OVERVIEW | Keyword difficulty, search volume, CPC, SERP features |
| AHREFS_BATCH_URL_ANALYSIS | Analyze up to 100 URLs at once |
| AHREFS_RETRIEVE_ORGANIC_KEYWORDS | Top ranking keywords for a domain |

**Ahrefs pitfalls:**
- `select` parameter is required — omitting it causes errors; specify exactly which columns you want
- Dates must be `YYYY-MM-DD`
- Batch max is 100 URLs
- Filter syntax is Ahrefs-specific (not SQL)
- Bare domains only: `example.com` not `https://example.com`

**SEO Audit workflow:**
```
1. RUBE_SEARCH_TOOLS("get site metrics and backlinks from Ahrefs")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "ahrefs")
3. RUBE_MULTI_EXECUTE_TOOL(AHREFS_RETRIEVE_SITE_EXPLORER_METRICS, {target: "domain.com", select: ["ahrefs_rank","domain_rating","backlinks","referring_domains"]}, {})
4. RUBE_MULTI_EXECUTE_TOOL(AHREFS_FETCH_ALL_BACKLINKS, {target: "domain.com", select: ["url_from","domain_rating_source","anchor","link_type"], limit: 100}, {})
5. RUBE_MULTI_EXECUTE_TOOL(AHREFS_EXPLORE_KEYWORDS_OVERVIEW, {keywords: ["keyword1","keyword2"], country: "us"}, {})
```

---

### Web Scraping

#### Apify — `apify`

| Feature | Detail |
|---|---|
| What it is | 1000+ ready-made Actors for scraping any website |
| Sync mode | Waits for result (5 min timeout max) |
| Async mode | Starts Actor, poll for completion |
| Pagination | Max 1000 items/page; always check for continuation |
| Key use cases | Google SERP, LinkedIn, Amazon, Instagram, news sites, custom crawls |

**Apify pitfalls:**
- Each Actor has a unique input schema — always run RUBE_SEARCH_TOOLS to get the current schema before executing
- Enum values must be lowercase
- For large datasets: use async mode + poll for dataset ID, then fetch results in pages

**Apify workflow:**
```
1. RUBE_SEARCH_TOOLS("scrape Google search results with Apify")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "apify")
3. RUBE_MULTI_EXECUTE_TOOL(<ACTOR_SLUG>, {<input per schema>}, {})
```

#### AgentQL — `agentql`

Natural language web extraction — describe what you want to extract in plain English. No selector knowledge needed.

```
RUBE_MULTI_EXECUTE_TOOL(<AGENTQL_EXTRACT_SLUG>, {url: "https://...", query: "extract all product names and prices"}, {})
```

#### Agenty — `agenty`

Structured scraping and data extraction pipelines. Good for repeated scheduled scrapes.

---

### Financial Data

#### Alpha Vantage — `alpha_vantage`

Real-time and historical financial market data: stocks, forex, crypto, economic indicators.

```
1. RUBE_SEARCH_TOOLS("get stock price history from Alpha Vantage")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "alpha_vantage")
3. RUBE_MULTI_EXECUTE_TOOL(<SLUG>, {symbol: "AAPL", interval: "daily"}, {})
```

#### Benzinga — `benzinga`

Financial news, press releases, analyst ratings, and earnings data.

```
1. RUBE_SEARCH_TOOLS("get financial news from Benzinga")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "benzinga")
3. RUBE_MULTI_EXECUTE_TOOL(<SLUG>, {tickers: ["AAPL","TSLA"], dateFrom: "2026-01-01"}, {})
```

---

### Analytics & Enrichment

#### BigML — `bigml`

ML model training, predictions, and data analysis without writing code. Create datasets, train classifiers/regressors, run predictions.

#### BigPicture — `bigpicture_io`

B2B company data enrichment. Look up firmographic data (industry, employee count, tech stack, funding) for any company domain.

```
1. RUBE_SEARCH_TOOLS("enrich company data with BigPicture")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "bigpicture_io")
3. RUBE_MULTI_EXECUTE_TOOL(<SLUG>, {domain: "company.com"}, {})
```

---

### Standalone Skills (no MCP needed)

#### content-research-writer

Collaborative writing pipeline: topic briefing → outline → research → hook variations → full draft.

**How to invoke:** Describe your topic and target audience. The pipeline will:
1. Propose an outline — get approval before proceeding
2. Research key claims and supporting data
3. Generate 3 hook variations for approval
4. Write the full draft incorporating approved hook

**Best for:** Blog posts, thought leadership articles, product announcements, newsletters

#### competitive-ads-extractor

Scrapes Facebook Ad Library and LinkedIn Campaign Manager to analyze competitor ad creative.

**How to invoke:** Provide a competitor name and/or domain.

**Output:** Ad copy patterns, CTAs used, creative formats, estimated spend indicators, positioning angles

#### firecrawl-web-agent

Autonomous web-research agent (Firecrawl, ~1.2k+ stars) built on LangChain's Deep Agents harness — plans, searches, scrapes and synthesizes an answer to a research question rather than returning raw results.

**How to invoke:** Provide the research question; it handles planning, searching and scraping itself.

**Best for:** A synthesized, sourced answer rather than a single scraped page — use instead of chaining individual Ahrefs/Apify/AgentQL calls by hand when the deliverable is an answer, not raw data.

---

## Key Patterns

### Pattern 1 — Full SEO Audit

```
CONNECT: ahrefs
→ Site metrics (DR, traffic, backlinks)
→ Top backlinks (DR, anchor text, link type)
→ Organic keywords (position, volume, difficulty)
→ Batch URL analysis on top pages
→ Synthesize: strengths, gaps, quick wins
```

### Pattern 2 — Competitor Web Scrape

```
CONNECT: apify or agentql
→ Identify the right Actor/query for the target site
→ Run sync (small) or async (large) extraction
→ Parse and structure the output
→ Cross-reference with Ahrefs for SEO context if needed
```

### Pattern 3 — Market Research Brief

```
Standalone: content-research-writer
→ Topic: "[market/industry] landscape for [audience]"
→ Research phase: use Ahrefs + Benzinga + Alpha Vantage as data sources
→ Draft a structured brief with data citations
```

---

## Known Pitfalls

- **Never hardcode tool slugs** — schemas change; always run RUBE_SEARCH_TOOLS first
- **Always include `memory: {}`** in every RUBE_MULTI_EXECUTE_TOOL call
- **Ahrefs `select` is required** — always specify columns explicitly
- **Apify Actor schemas vary** — check the specific Actor's input schema before running
- **HTTP 403** = configuration error — fix the connection, don't retry
- **Pagination** — always check for continuation tokens on large datasets (Ahrefs, Apify)
- **AgentQL** — works best with specific, structured extraction queries; vague queries return messy data

---

## Reference

- [[modes/automation/SKILL]] — core Composio pattern + full integration catalog
