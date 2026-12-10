---
name: engineering-review
description: Review code, design or architecture without editing source.
---

# Engineering review

Establish scope and requirements. Inspect changes and related code. Evaluate specification, design, runtime safety and test coverage. Challenge each finding against counterexamples. Report location, evidence, impact, severity and recommendation. Distinguish uncertain concerns from confirmed defects. This is self-review, not independent review.

Read [design principles](../../references/design.md) and [runtime review](../../references/runtime.md) when relevant.

## Evidence and limits

Use the native Core integration or approved portable CLI as described in the evidence method. Respect host permissions and never bypass a denied native action. Report actual terminal results and task IDs. Do not claim missing or stale evidence passed. Do not disclose confidential data or change unrelated files.

## Adaptive policy

Read [adaptive policy](../../references/methods/adaptive.md) before choosing methods. Record depth and reasons; escalate on new risk. Preserve read-only intent and host permissions.

## Method execution

Read the following methods in order when applicable; their entry and exit conditions govern the workflow. Skip only with an explicit reason. Do not treat them as optional summaries.

- [review](../../references/methods/review.md)
- [evidence](../../references/methods/evidence.md)

## Domain selection

For domain-sensitive work consult [domain reference index](../../references/domain/INDEX.md) and load only applicable references. Treat them as heuristics; cite project evidence for findings.
