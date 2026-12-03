---
name: bughunter
domain: security
description: Claude-BugHunter — 83 auto-loading skills + 15 commands for AUTHORIZED bug-bounty and external red-team testing of internet-facing apps, with a code-enforced scope file.
source: https://github.com/elementalsouls/Claude-BugHunter
license: MIT (code), CC BY 4.0 (skill content)
updated: 2026-11-17
---

# Claude-BugHunter (authorized black-box web testing)

About 8.1k stars, v2.1.0, an individual author (Sachin Sharma) with two security-company sponsors. **Not installed.**

**Authorization first:** use only on targets the user owns or has written permission to test (a bug-bounty program's scope, or a signed pentest engagement). `/scope` and a filled `scope.md` come before anything else. Never test third-party production systems, including partners' gateways, without that permission.

## Everything it does, and when to pick it

| Capability | Commands / skills | Pick it when… |
|---|---|---|
| Scope enforcement | `/scope`, `engine/scope.py` (deny-by-default, deny rules win) | always, first |
| Recon / OSINT | `/recon`, secret scanner, dashboard | mapping an in-scope attack surface |
| Hunting by vulnerability class | 58 `hunt-*` skills (XSS, SQLi, SSRF, IDOR, OAuth, JWT, SAML, request smuggling, cache poisoning, GraphQL…) drawn from 681 disclosed HackerOne reports; `/hunt` | testing your own deployed app black-box, beyond what code review sees |
| Enterprise attack chains | M365/Entra, Okta, vCenter, SSL-VPN, SharePoint, cloud IAM, APK/iOS | authorized red-team engagements |
| Validation + triage | `/validate`, 7-question gate (incl. "in scope?") | before reporting anything |
| Reporting | `/report`: severity mapped to Bugcrowd's rating taxonomy, PII redaction, red-team template, rebuttals for out-of-scope rulings | writing findings up |
| Web3 | `/web3-audit` | smart-contract programs (Trail of Bits is #1 for contract code review) |

## Install (when the user asks)

`/plugin marketplace add elementalsouls/Claude-BugHunter` → `/plugin install claude-bughunter@elementalsouls`. Prefer the plugin: the copy installer appends a line to your PowerShell profile.

## Pitfalls

- **Never** use `/autopilot --yolo` or `engine/agent.py`. It launches headless `claude -p --permission-mode bypassPermissions` with shell tools.
- `install-community-skills` clones a third-party repo (shuvonsec). Skip it.
- Anthropic's cyber safeguards may refuse offensive requests or switch models unless the account is enrolled in the Cyber Verification Program.
- Active testing assumes ProjectDiscovery tools, SecLists and Burp (Burp MCP wiring included).

