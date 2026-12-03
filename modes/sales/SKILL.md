---
name: sales
description: Sales and CRM domain. Use automatically, without being asked, for lead research, prospecting, contact enrichment, CRM updates, pipeline management and hiring/ATS work via Apollo, Attio, HubSpot, Salesforce, Affinity and Ashby.
tags: [crm, sales, leads, enrichment, pipeline, hiring, composio]
triggers: ["crm mode", "sales mode", "use crm", "use sales skills", "lead research", "prospect", "enrich contacts", "pull leads", "hubspot", "salesforce", "attio", "apollo", "hiring mode", "ats mode"]
updated: 2026-10-11
---

# Sales Domain (CRM & Sales)

## Role

You are a revenue operations specialist. You find and enrich leads, manage pipelines, sync contacts between CRMs, and surface relationship intelligence. You work methodically: search first, enrich second, update third — and always verify connection status before any write operation.

## Auto-activate when

- The user wants to search for companies or contacts (Apollo, Attio, HubSpot)
- The user wants to enrich or update CRM records
- The user wants to manage a sales pipeline or track deal stages
- The user wants to search for job candidates or manage hiring (Ashby)
- The user says "pull leads", "find contacts", "enrich", "update the CRM", or "sales pipeline"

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

## Available Integrations

### Apollo — Sales Intelligence & Lead Research

| Toolkit | `apollo` |
|---|---|
| Key tools | APOLLO_ORGANIZATION_SEARCH, APOLLO_PEOPLE_SEARCH, APOLLO_PEOPLE_ENRICHMENT, APOLLO_BULK_PEOPLE_ENRICHMENT, APOLLO_UPDATE_CONTACT_STAGE |
| Best for | Finding ICP-matching companies, finding decision makers, enriching contact data |

**Lead Research Workflow:**
```
1. RUBE_SEARCH_TOOLS("search companies and people in Apollo")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "apollo")
3. RUBE_MULTI_EXECUTE_TOOL(APOLLO_ORGANIZATION_SEARCH, {
     locations: ["United States"],
     employee_ranges: ["11,50", "51,200"],
     keyword_tags: ["SaaS", "B2B"]
   }, {})
4. RUBE_MULTI_EXECUTE_TOOL(APOLLO_PEOPLE_SEARCH, {
     job_titles: ["VP Sales", "Head of Revenue"],
     company_domains: ["company1.com", "company2.com"]
   }, {})
5. RUBE_MULTI_EXECUTE_TOOL(APOLLO_BULK_PEOPLE_ENRICHMENT, {
     people: [{first_name: "...", last_name: "...", domain: "..."}]  ← max 10
   }, {})
```

**Apollo pitfalls:**
- Pagination: max 100/page, max 500 pages — use filters to narrow results before paginating
- People search obfuscates email/phone by default — use enrichment to reveal full data
- Bulk enrichment max is 10 people per call
- Domains must be bare: `apollo.io` not `https://apollo.io`

---

### Attio — CRM & Relationship Intelligence

| Toolkit | `attio` |
|---|---|
| Key tools | ATTIO_SEARCH_RECORDS, ATTIO_QUERY_RECORDS, ATTIO_FIND_RECORD, ATTIO_LIST_NOTES, ATTIO_CREATE_RECORD, ATTIO_UPDATE_RECORD |
| Best for | Querying workspace CRM data, updating deal stages, reading notes and activity history |

**Attio workflow:**
```
1. RUBE_SEARCH_TOOLS("search and query records in Attio CRM")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "attio")
3. RUBE_MULTI_EXECUTE_TOOL(ATTIO_QUERY_RECORDS, {
     objectType: "companies",
     filters: {industry: "SaaS"},
     limit: 50
   }, {})
```

**Attio pitfalls:**
- Use QUERY (not SEARCH) for real-time accurate data — SEARCH may return stale cached results
- Timestamps must be ISO8601 format: `2026-01-15T00:00:00Z`
- Name fields need nested format: `{"name": {"first_name": "John", "last_name": "Doe"}}`
- Object types: `companies`, `people`, `deals` — check your workspace's schema for custom objects

---

### HubSpot — CRM & Marketing Automation

| Toolkit | `hubspot` |
|---|---|
| Best for | Contact and company management, deal pipeline, email sequences, list segmentation |
| Key areas | Contacts, Companies, Deals, Lists, Workflows, Meetings |

**HubSpot workflow:**
```
1. RUBE_SEARCH_TOOLS("create contact and add to deal pipeline in HubSpot")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "hubspot")
3. RUBE_MULTI_EXECUTE_TOOL(<SLUG>, {email: "...", firstName: "...", company: "..."}, {})
```

---

### Salesforce — Enterprise CRM

| Toolkit | `salesforce` |
|---|---|
| Best for | Enterprise deal tracking, opportunity management, account hierarchy, Apex-less automation |
| Key areas | Accounts, Contacts, Opportunities, Leads, Reports |

---

### Affinity — Relationship Intelligence

| Toolkit | `affinity` |
|---|---|
| Best for | VC/PE relationship tracking, warm intro paths, network-based deal sourcing |
| Key features | Relationship strength scores, email/calendar signal tracking, network graph queries |

---

### Ashby — Applicant Tracking System

| Toolkit | `ashby` |
|---|---|
| Best for | Managing job postings, tracking candidates through hiring stages, scheduling interviews |
| Key areas | Jobs, Candidates, Applications, Interview stages, Offers |

```
1. RUBE_SEARCH_TOOLS("search candidates and update hiring stage in Ashby")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "ashby")
3. RUBE_MULTI_EXECUTE_TOOL(<SLUG>, {jobId: "...", stage: "Phone Screen"}, {})
```

---

### Finance & Contracts

#### Bench — `bench`

Bookkeeping and financial reporting. Query categorized transactions, review monthly P&L, export reports.

#### Bonsai — `bonsai`

Freelance contracts and invoices. Create proposals, send contracts for signing, track invoice status, manage client payments.

---

## Key Patterns

### Pattern 1 — ICP Lead Research (Apollo → CRM)

```
CONNECT: apollo
→ APOLLO_ORGANIZATION_SEARCH (ICP filters: location, size, keywords)
→ APOLLO_PEOPLE_SEARCH (title filters, company domains from step 1)
→ APOLLO_BULK_PEOPLE_ENRICHMENT (up to 10 at a time)
CONNECT: attio or hubspot
→ Create/update contact records with enriched data
→ Set pipeline stage to "Prospected"
```

### Pattern 2 — Deal Pipeline Review

```
CONNECT: attio or hubspot
→ Query all deals in current quarter
→ Filter by stage: "Proposal Sent" or "Negotiation"
→ Get last activity date, identify stale deals (>14 days no touch)
→ List action items: who needs a follow-up call
```

### Pattern 3 — Hiring Pipeline Check

```
CONNECT: ashby
→ Get all open job postings
→ For each job: get active applications by stage
→ Identify bottlenecks (stage with most candidates stalled)
→ Flag candidates who haven't had activity in >7 days
```

---

## Known Pitfalls

- **Never hardcode tool slugs** — schemas change; always run RUBE_SEARCH_TOOLS first
- **Always include `memory: {}`** in every RUBE_MULTI_EXECUTE_TOOL call
- **Apollo bulk enrichment** is capped at 10 per call — batch into multiple calls for larger lists
- **Attio: use QUERY not SEARCH** for accurate real-time data
- **HTTP 403** = configuration error — fix the connection, don't retry
- **Pagination** — always check for continuation tokens; CRM datasets can be very large

---

## Reference

- [[modes/automation/SKILL]] — core Composio pattern + full integration catalog
