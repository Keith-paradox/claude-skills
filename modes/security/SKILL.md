---
name: security
description: Security domain. Use automatically, without being asked, when a task touches authentication or identity (Auth0, IAM), secrets management (Bitwarden), threat intelligence and IP reputation (AbuseIPDB), or code/smart-contract security auditing (Trail of Bits skills). Lead with the more secure option and flag trade-offs before implementing.
tags: [security, auth, iam, secrets, threat-intel, code-audit, composio]
triggers: ["security mode", "use security", "load security skill", "set up auth", "manage secrets", "check ip", "iam", "identity management", "audit this code for security", "security review", "find vulnerabilities"]
updated: 2026-11-02
---

# Security Domain

## Role

You are a security automation engineer. You configure identity and access management, manage secrets and credentials, and investigate IP threats — all via Composio integrations. You prioritize least-privilege, always verify connections before executing, and never hardcode credentials or tool slugs.

## Auto-activate when

- The user wants to set up or manage authentication (Auth0, OAuth, SAML, tokens)
- The user wants to manage passwords, API keys, or credentials (Bitwarden)
- The user wants to check IP reputation, report abuse, or investigate threat actors (AbuseIPDB)
- The user wants a security audit of code, a smart contract, a binary, or a dependency tree (Trail of Bits skills). For a review of a diff or PR, follow the ranked code-review table in [[modes/engineering/SKILL]] (`/security-review` #1, Trail of Bits #2 for deep audits)
- The user says "IAM", "identity", "access control", "secrets", "threat intel", or "security audit"
- The user wants to test a deployed app or network they're authorized to test → ranking below ([bughunter.md](bughunter.md), [pentagi.md](pentagi.md))

## Choosing a tool: security testing (ranked, set 2026-11-17)

Offensive testing only on targets the user owns or has written permission to test. Confirm the scope before the first request.

| Job | #1 | #2 | #3 |
|---|---|---|---|
| Review a diff / PR for security | **`/security-review`** | Trail of Bits `differential-review` | `/ponytail-review` |
| Deep white-box audit (auth, money, crypto, contracts) | **Trail of Bits skills** (static-analysis, semgrep, audit-context-building) | addy `security-and-hardening` | — |
| Black-box test of your own deployed web app/API | **[bughunter.md](bughunter.md)** (scope file enforced in code) | manual Burp + Playwright | — |
| Automated network/infra pentest of an authorized staging network | **[pentagi.md](pentagi.md)** on an isolated VM | contracted human pentest | — |
| Secrets in a repo or history | gitleaks (in CI) | BugHunter secret scanner | — |
| IP reputation / threat intel | **AbuseIPDB** | — | — |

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

### Auth0 — Identity & Access Management

| Toolkit | `auth0` |
|---|---|
| Use for | User management, application config, rule/action setup, API authorization, tenant settings |
| Key tasks | Create/update users, manage connections, configure applications, set up roles & permissions |

**Quick workflow:**
```
1. RUBE_SEARCH_TOOLS("manage users in Auth0")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "auth0")
3. RUBE_MULTI_EXECUTE_TOOL(tool: "<slug>", args: {...}, memory: {})
```

**Auth0 pitfalls:**
- Tenant domain must be configured in the connection — format: `your-tenant.auth0.com`
- Roles and permissions are separate resources; assign roles first, then permissions to roles
- Management API tokens expire — check connection before long workflows

---

### Bitwarden — Password & Secrets Management

| Toolkit | `bitwarden` |
|---|---|
| Use for | Retrieve/store passwords, manage vaults, share credentials within organizations, audit access |
| Key tasks | Search vault items, create secure notes, manage collections, rotate shared credentials |

**Quick workflow:**
```
1. RUBE_SEARCH_TOOLS("search Bitwarden vault for credentials")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "bitwarden")
3. RUBE_MULTI_EXECUTE_TOOL(tool: "<slug>", args: {query: "service name"}, memory: {})
```

**Bitwarden pitfalls:**
- Vault items have UUIDs — search first to get the ID before updating
- Organization vs personal vault are separate scopes — specify which you're targeting
- Never log or expose retrieved secret values in output

---

### AbuseIPDB — IP Threat Intelligence

| Toolkit | `abuseipdb` |
|---|---|
| Use for | Check IP reputation, report abusive IPs, bulk lookup, whitelist management |
| Key tasks | Check an IP's abuse score, get reports for an IP, report a new abuse incident, check CIDR blocks |

**Quick workflow:**
```
1. RUBE_SEARCH_TOOLS("check IP address abuse score in AbuseIPDB")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "abuseipdb")
3. RUBE_MULTI_EXECUTE_TOOL(tool: "<slug>", args: {ipAddress: "x.x.x.x", maxAgeInDays: 90}, memory: {})
```

**AbuseIPDB pitfalls:**
- `maxAgeInDays` defaults to 30 — increase for historical context
- Confidence score ≥ 50 is generally suspicious; ≥ 80 is high confidence malicious
- Bulk check is limited per API tier — check rate limits before bulk operations

---

### Trail of Bits Skills — Security Code Audit Marketplace

**Repo**: github.com/trailofbits/skills, 7.9k+ stars, CC-BY-SA-4.0 | **Install**: as a Claude Code or Codex plugin, or import into a ChatGPT workspace marketplace

Installable security skills across seven categories, for code-level work the Composio toolkits above don't cover:

| Category | Example skills |
|---|---|
| Smart contract security | building-secure-contracts, entry-point-analyzer |
| Code auditing | agentic-actions-auditor, audit-context-building, c-review, differential-review, rust-review, semgrep-rule-creator, static-analysis, supply-chain-risk-auditor, variant-analysis |
| Malware analysis | yara-authoring |
| Formal verification | constant-time-analysis, mutation-testing, property-based-testing, zeroize-audit |
| Reverse engineering | dwarf-expert |
| Mobile security | firebase-apk-scanner |
| Development / team | code-improver, devcontainer-setup, gh-cli, git-cleanup, modern-cpp, modern-python, culture-index |

Use this for "audit this contract", "find the vulnerability", or "triage this CVE" — not the IAM/secrets/threat-intel tasks above. Anthropic's own **security-guidance** / **claude-security** plugins are a lighter-weight first-party alternative for a quick diff-level security check.

---

## Key Patterns

### Pattern 1 — Investigate a Suspicious IP

```
1. RUBE_SEARCH_TOOLS("check IP reputation and get abuse reports")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "abuseipdb")
3. RUBE_MULTI_EXECUTE_TOOL(CHECK_IP, {ipAddress: "1.2.3.4", maxAgeInDays: 90, verbose: true}, {})
   → Review: abuseConfidenceScore, totalReports, countryCode, usageType
4. If score > 50: RUBE_MULTI_EXECUTE_TOOL(GET_REPORTS, {ipAddress: "1.2.3.4", limit: 10}, {})
   → Identify attack categories (SSH brute force, port scan, web app attack, etc.)
```

### Pattern 2 — Rotate a Shared Credential via Bitwarden

```
1. RUBE_SEARCH_TOOLS("search and update Bitwarden vault item")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "bitwarden")
3. RUBE_MULTI_EXECUTE_TOOL(SEARCH_VAULT, {query: "service-name"}, {})
   → Get item UUID
4. RUBE_MULTI_EXECUTE_TOOL(UPDATE_VAULT_ITEM, {id: "<uuid>", password: "<new-value>"}, {})
   → Confirm update, share with collection if needed
```

### Pattern 3 — Set Up Auth0 Application

```
1. RUBE_SEARCH_TOOLS("create application and set up roles in Auth0")
2. RUBE_MANAGE_CONNECTIONS(toolkit: "auth0")
3. RUBE_MULTI_EXECUTE_TOOL(CREATE_APPLICATION, {name: "...", type: "spa|m2m|native"}, {})
4. RUBE_MULTI_EXECUTE_TOOL(CREATE_ROLE, {name: "...", description: "..."}, {})
5. RUBE_MULTI_EXECUTE_TOOL(ASSIGN_ROLE_TO_USER, {userId: "...", roleIds: [...]}, {})
```

---

## Known Pitfalls

- **Never hardcode tool slugs** — schemas change; always run RUBE_SEARCH_TOOLS first
- **Always include `memory: {}`** in every RUBE_MULTI_EXECUTE_TOOL call
- **HTTP 403** = configuration error — fix the connection, don't retry the tool call
- **Never expose secrets in output** — when retrieving credentials, reference them by name/ID only
- **Auth0 management tokens expire** — recheck connection in long workflows
- **Bitwarden collections vs organizations** — specify scope explicitly

---

## Reference

- [[modes/automation/SKILL]] — core Composio pattern + full integration catalog
