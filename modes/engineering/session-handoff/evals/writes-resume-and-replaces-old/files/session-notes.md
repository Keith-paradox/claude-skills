Session notes (Tuesday)
- Merged PR #812: webhook retry backoff (deployed to dev, verified).
- PR #815 open: payout partner lock. CI red on lint, fix pending in branch feat/partner-lock.
- Started fixing quote expiry bug in branch fix/quote-expiry; changed src/quote.js, tests not written yet. Next: add test for expiry at exactly 300s, then run npm test.
- Blocked: SES production access waiting on Sam (asked Monday).
- Decision: keep fees in minor units end to end (Alex agreed).
- Alex still needs to answer: should refunds of partial payouts be allowed?
- Used API token sk_test_51HxQ2eZvKYlo2C for the dev calls today.
