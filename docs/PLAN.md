# Project plan

A document copilot for companies that cannot send confidential files to outside AI services.

## How each phase works
Build > test on localhost > write the guide with simple answers > push when the owner says so

After the last phase: one end-to-end review, where the owner explains every flow in their own words.

| # | Phase | Status | Be able to explain |
|---|---|---|---|
| 1 | [Working search](phases/01-working-search.md) | Pushed, not merged | Why the AI could not search, and what `bindTools` does |
| 2 | [Citations](phases/02-citations.md) | Built and tested, not pushed | How a number in the answer leads back to a PDF passage |
| 3 | [Demo polish](phases/03-demo-polish.md) | Built and tested, not pushed | Why a screenshot widget is a privacy risk here |
| 4 | Accuracy test: 30-50 questions with known answers | To do | How accuracy is measured, and what fails |
| 5 | Chat memory | To do | How "shorten that" becomes a full question |
| 6 | Safe cache, separate per user | To do | Why the old shared cache leaked answers |
| 7 | Guardrails and security tests | To do | What prompt injection is and how it is blocked |
| 8 | Private AI model | To do | Where document text travels, before and after |
| 9 | Company controls: roles, audit log, one-command setup | To do | How each team sees only its own documents |
