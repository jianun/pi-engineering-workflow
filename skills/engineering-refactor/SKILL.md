---
name: engineering-refactor
description: Improve code structure while preserving agreed behavior.
---

# Engineering refactor

Establish behavior baseline. Identify concrete design friction. Compare alternatives and define scope. Preserve contracts. Make incremental changes and run regression verification. Report any intentional behavior changes separately.

Read [design principles](../../references/design.md) and [runtime review](../../references/runtime.md) when relevant.

## Evidence and limits

Use available Engineering Core tools for configured verification, respecting approvals. Report actual terminal results and task IDs. Do not claim missing or stale evidence passed. Do not disclose confidential data or change unrelated files.

## Upstream method adapter

Consult [Pi compatibility adapter](../../references/upstream-adapter.md) for the applicable discipline. Local scope and approval rules take precedence.

## Domain selection

For domain-sensitive work consult [domain reference index](../../references/domain/INDEX.md) and load only applicable references. Treat them as heuristics; cite project evidence for findings.
