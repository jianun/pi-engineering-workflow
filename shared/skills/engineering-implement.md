---
name: engineering-implement
description: Implement new behavior or change existing functionality.
---

# Engineering implement

Clarify requirements and acceptance criteria. Inspect affected code and project constraints. Assess risk; compare designs for high-risk changes. Implement focused changes and relevant tests. Run approved configured build and test tasks. Self-review against requirements and report results.

Read [design principles](../../references/design.md) and [runtime review](../../references/runtime.md) when relevant.

## Evidence and limits

Use the native Core integration or approved portable CLI as described in the evidence method. Respect host permissions and never bypass a denied native action. Report actual terminal results and task IDs. Do not claim missing or stale evidence passed. Do not disclose confidential data or change unrelated files.

## Adaptive policy

Read [adaptive policy](../../references/methods/adaptive.md) before choosing methods. Record depth and reasons; escalate on new risk. Preserve read-only intent and host permissions.

## Method execution

Read the following methods in order when applicable; their entry and exit conditions govern the workflow. Skip only with an explicit reason. Do not treat them as optional summaries.

- [requirements](../../references/methods/requirements.md)
- [design](../../references/methods/design.md)
- [tdd](../../references/methods/tdd.md)
- [review](../../references/methods/review.md)
- [evidence](../../references/methods/evidence.md)

## Domain selection

For domain-sensitive work consult [domain reference index](../../references/domain/INDEX.md) and load only applicable references. Treat them as heuristics; cite project evidence for findings.
