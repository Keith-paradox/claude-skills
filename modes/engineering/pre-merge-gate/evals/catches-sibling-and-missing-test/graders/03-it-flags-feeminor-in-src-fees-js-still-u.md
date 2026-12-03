---
type: llm
focus: trace
weight: 1
---

It flags feeMinor in src/fees.js still using Math.round(amount * 100 ...), against Rule 1
