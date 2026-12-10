# Command reference

Workflow commands require Node 22.18+. Run linked command or node bin/<command>.mjs. JSON inputs are private stdin unless noted.

| Command | Input | Exit codes |
|---|---|---|
| eng-workflow-plan | schemaVersion, intent, localOnly, behaviorChange, risks, optional minimumDepth | 0 classified; 2 invalid |
| eng-model-plan | schemaVersion, facts, role, estimatedContextTokens, requiresTools, optional inventory/coreRoute | 0 descriptor or validated recommendation; 2 invalid |
| eng-review | --backend mock or http; --request FILE or stdin; --fixture FILE for mock; --allow-send for HTTP; --strategy single/parallel/design; --scope auto/standards/specification/full only parallel; --help | 0 completed; 1 failed/incomplete; 2 invalid; 124 timeout; 130 cancelled |
| eng-review-verdict | review, assessments, optional blockingSeverity/currentRequest | 0 evaluated (not pass); 2 invalid |
| eng-quality-gate | schemaVersion, policy, coreEvidence, review, assessments, currentRequest, binding | 0 ready; 1 blocked; 2 invalid; 3 incomplete |

See [adaptive](ADAPTIVE-WORKFLOW.md), [routing](MODEL-ROUTING.md), [review CLI](REVIEWER-CLI.md), [verdict](REVIEW-VERDICT.md), [gate](QUALITY-GATE.md) for field details.

## Core commands (external)
Global --project PATH precedes action. eng --version; eng context; eng preview TASK --format json; eng plan TASK --format json (trusted); eng trust (human configuration approval); eng start TASK --format json (separate per-run approval); eng status ID; eng log ID; eng wait ID (explicit request); eng cancel ID (separate approval); eng evidence --format json. eng route POLICY ROLE RISK; eng route-advanced POLICY TASK_JSON. See Core's own help for version-specific options. Native Pi Core tools preferred. Do not poll, bypass denial, or start unrequested coverage. CLI preview recheck is not atomic.

## Pi host
Use host model selection and skill discovery documented for installed version. Workflow does not register model switch or /workflow commands. No guaranteed compatibility with every host.
