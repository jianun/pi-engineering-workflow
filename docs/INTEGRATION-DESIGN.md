# Integration architecture — proposed

## Invariants

Engineering Core is an independent CLI and optional Pi adapter. No dependency on Workflow, Guard, or reviewer. Preserve existing CLI, task approval and evidence contracts. Workflow is an independently installable skills-first package. Without Core it may reason and review, but managed verification is unavailable; never silently bypass approval. Guard is independently installable and owns general tool safety, not engineering methods. Pi SDK owns session primitives. No new mandatory runtime service.

## Design

Keep six skills and pinned methods. Prefer skill-driven orchestration over a fixed state machine. Core tools project_context, task_start, task_log and workflow_status provide execution context and evidence. Do not register duplicates. Do not poll or restart Core tasks. Use Core's verdict verbatim, distinguishing configured verification from requirements satisfaction. No automatic coverage runs or retries of uncertain runs. Review-only requests do not require builds. Optional independent reviewer uses a fresh SDK session with explicit resource loading, read-only tool allowlist, bounded concurrency, cancellation and structured results. A tool allowlist is not an OS sandbox. No default extension discovery for reviewers until verified safe. Use Core model recommendation when available without bypassing approval.

## Refactoring sequence

1. Keep stacked PRs in draft. Validate baseline tests and pin SDK.
2. Replace alpha.5 mandatory stage gate and fixed stage progression with skills-first orchestration. Retain decision support only where a demonstrated use case requires it. Remove redundant state and direct evidence parser if existing tools suffice.
3. Validate optional safety extension compatibility separately; do not merge or delete safety functionality. Repository naming and migration require separate review.
4. Prototype reviewer using SDK session primitives rather than a generic agent framework. Add abstraction only when a second real use case needs it.
5. Verify standalone and combined installation, build-only and build/test projects, blocked/stale evidence, read-only review, plan-mode behavior, background completion, session changes and independent reviewer restrictions.

## Acceptance

Core CLI works without Pi or other extensions; Core Pi adapter works without Workflow; Workflow skills load without Core; missing Core is reported; Guard works without Workflow; combined extensions preserve approval and prompt sections; no duplicate tool names or task polling; reviewer cannot edit or execute builds; reports distinguish evidence from review. Run existing Core checks unchanged and Workflow unit/typecheck/live acceptance before merge.

Status: proposed architecture only. No repository deletion, rename, code refactor, or merge performed by this audit.
