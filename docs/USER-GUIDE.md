# User guide — 0.1.0-beta.1.2

## Daily workflow
State intent, scope, acceptance criteria and constraints. Ask for engineering-implement, engineering-debug, engineering-design, engineering-refactor, engineering-review or engineering-test explicitly if host does not select it. Agent inspects facts, classifies depth, records reasons, loads relevant methods and domain references, and escalates when risk changes. No /workflow commands or stage runtime.

## Implementation and debugging
Clarify consequential requirements; compare designs when needed and obtain design approval before consequential implementation. For behavior changes write a behavioral regression test, observe expected RED failure and actual GREEN result; do not invent test output. Debug with reproducible failure, ranked hypotheses, targeted instrumentation and regression cleanup. Refactor preserves observable behavior. Use approved Core tasks; capture exact run ID and return while pending. On follow-up query status/log/evidence, not latest run. Recheck evidence after edits. No automatic coverage, retries or trust.

## Design and review
Read-only design compares alternatives, hidden complexity, dependencies, failure paths, ownership and threading. Design CLI requires mode design and requirements. Review pin comparison scope and include relevant tracked/untracked material. Choose standards for coding/architecture, specification for compliance, full for both. Explicit compliance without requirements is incomplete. Independent HTTP review requires approved endpoint/model/material/cost; otherwise report unavailable and distinguish self-review. Assess each finding against source and counterexamples; confirmed, uncertain or rejected with evidence and assessor. Evaluate original parallel report with empty assessments to obtain IDs, then submit assessments and reconstructed current request. Stale material invalidates verdict. See [verdict](REVIEW-VERDICT.md).

## Model and quality
Use eng-workflow-plan for depth and eng-model-plan for Core descriptor. Route with Core, validate recommendation, then obtain host/user approval before model change or transmission. No automatic model switching. For code delivery obtain fresh Core evidence and current review material, approved quality policy and explicit scope binding. Run eng-quality-gate; ready is advisory only. Blocked or incomplete requires explanation, not policy weakening. Design/review-only tasks do not require delivery gate.

## Final report
State scope, depth/reasons, changes or design decision, actual model if known, task IDs and terminal evidence, review scope/findings/verdict/freshness, gate status if applicable, unavailable or skipped methods and remaining risks. Never claim release authorization. See [examples](WORKFLOW-EXAMPLES.md) and [commands](COMMAND-REFERENCE.md).
