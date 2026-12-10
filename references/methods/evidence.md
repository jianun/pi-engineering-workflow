# Engineering Core evidence contract

Core owns execution, fingerprints, dependencies, trust and verification. Choose one integration per task: native Core tools when available and authorized; otherwise the Core CLI if the host permits it. Never switch to CLI to bypass a native denial or plan/read-only restriction. If neither is available, report managed verification unavailable.

## Native integration

Use project_context, task_start and workflow_status when available. For background runs report the run ID and end the turn; rely on Core notifications, do not poll or call task_wait unless explicitly asked to wait.

## Portable CLI integration (Core 1.5.1 contract)

Use the user's intended module path, not an inferred workspace root. Resolve ambiguity before execution. Discover the installed version with eng --version. For unknown versions inspect help and stop if the contract is unsupported. Read-only discovery (subject to host policy):

- eng --project "$PROJECT" context --format json
- eng --project "$PROJECT" evidence --format json
- eng --project "$PROJECT" preview "$TASK" --format json

Require schema_version 1, ok true and the expected data shape; an error, missing fields or unknown state is not success. Context supplies configured task names and trust state. Preview is not approval. Show the exact plan, task, module, digest and covered inputs privately to the user. Obtain explicit per-run approval through the host before starting. If trust is missing or changed, ask the user to inspect and grant trust themselves; never run eng trust on their behalf. Recheck preview and context after approval; if changed, ask again. This is advisory, not an atomic digest-bound execution authorization. If policy requires an atomic approval mechanism, use the native integration or ask the user to run the task.

After approval and only when dependencies are satisfied: eng --project "$PROJECT" start "$TASK" --format json. Use the returned run ID, never latest for a specific run. Start acceptance is not completion. Report the ID and end the turn. CLI hosts do not automatically receive Pi notifications; on the user's next status request query eng --project "$PROJECT" status "$RUN_ID" --format json and evidence. For explicit waiting use the supported wait command with the exact ID; distinguish pending from terminal. Read logs privately with eng --project "$PROJECT" log "$RUN_ID" (use bounded tail where supported). Cancellation requires separate approval. Never auto-retry uncertain, abandoned or blocked runs. Do not run setup, init, trust, environment lifecycle, recovery or configuration changes automatically.

## Common rules

Follow configured dependency order. Do not start coverage unless requested. Never bypass approval or write the mailbox. Report current Core verdict and per-task state/run ID, distinguishing build from test. RED requires the expected failing assertion, GREEN executed passing tests; a generic failure or build pass alone is insufficient. Re-query evidence after relevant edits and before final verification claims. Core determines freshness; do not recalculate it. A verified verdict does not prove specification satisfaction. Keep logs private and redact secrets. Review-only and design-only work must not start tasks without explicit scope expansion.

For code delivery, optionally evaluate eng-quality-gate with approved project policy, freshly queried Core envelope, original parallel review, assessments, reconstructed current request and caller-attested scope binding. Never weaken policy or invent evidence. Ready is advisory and does not authorize release. See package quality gate documentation. No gate required for design-only work.
