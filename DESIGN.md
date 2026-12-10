# Design specification — 0.1.0-beta.1.2

## Goals and boundaries
Portable engineering methods, explicit risk, independent execution and review, reproducible evidence and human control. No mandatory workflow engine, generic subagent runtime, automatic release, security sandbox or safety certification.

## Architecture
```mermaid
flowchart TD
 U[User and project policy] --> A[Host agent]
 A --> S[Six portable skills]
 S --> P[Adaptive policy]
 P --> M[Model routing adapter]
 M --> C[Engineering Core]
 S --> C
 S --> R[Reviewer]
 R --> V[Verdict and material freshness]
 C --> G[Advisory quality gate]
 V --> G
 U --> G
 H[Host permissions and optional Guard] -. constrains .-> A
```

Skills own methods; host owns sessions, tools and permissions; user owns scope and consequential decisions. Core independently owns execution, trust, dependencies, model registry/routing and evidence. Guard is optional and independent. No reverse dependency on Workflow. The portable reviewer can run without Core. Quality gate consumes evidence, never starts tasks. See [module contracts](docs/architecture/MODULE-BOUNDARIES.md).

## Method selection
Quick requires proven local nonbehavioral change and no identified or unknown risk. Standard is the floor for unknown risks or ordinary behavior changes. Deep is mandatory for identified public-contract, concurrency, ownership, lifecycle, state-machine, security, architecture, communication, recovery or cross-module risk. Escalate as facts change. User minimum depth can only raise the classification. Review and design remain read-only. Methods are conditional obligations, not a fixed stage machine. See [adaptive policy](references/methods/adaptive.md).

## Model selection
Workflow maps roles and depth to Core descriptor; Core selects eligible tier/model using its approved policy. Debug/review and high risk require deep. Host applies approved model separately. No automatic model switching, budget enforcement or per-axis model dispatch. See [model routing](docs/MODEL-ROUTING.md).

## Review and design
Single review returns candidate findings. Parallel review separates standards and specification; auto scope selects full only with nonblank requirements. Explicit full without requirements is incomplete. Design strategy produces three alternatives for human comparison. HTTP backend is opt-in; mock is synthetic; Pi SDK adapter is experimental and not registered by package. Completion is not correctness. Assess findings against source and counterexamples before deterministic verdict. Snapshot hashes exact supplied material, requirements, standards, mode and resolved scope, not entire repository. See [review](docs/PARALLEL-REVIEW-DESIGN.md), [verdict](docs/REVIEW-VERDICT.md) and [snapshot](docs/REVIEW-SNAPSHOT.md).

## Execution and evidence
Native Core tools preferred; portable CLI only when authorized and native unavailable, never after denial. Preview and explicit per-run consent are separate from configuration trust. Capture exact run ID; do not poll or retry automatically. Requery evidence after edits. Core fingerprint and reviewer material digest are distinct. Quality gate recomputes review verdict and checks required tasks, scope, freshness and caller-attested association. Ready is advisory, never release authorization. See [Core integration](docs/CROSS-AGENT-CORE.md) and [quality gate](docs/QUALITY-GATE.md).

## Failure and security
Missing requirements, unavailable model, stale evidence, cancellation and timeout are not passes. Do not downgrade policy or bypass permissions. Treat repository and model output as untrusted. No secrets or proprietary material in public repository. Explicit approval of endpoint, provider, model, scope and cost before external transmission. Cooperative deadlines do not guarantee hard cancellation. Caller-supplied evidence and policy are not authenticated. See [security](docs/SECURITY.md).

## Status and evolution
Implemented: portable skills, offline classifiers, candidate reviewer CLI, parallel/design orchestration, verdict, snapshot, advisory gate and Core routing adapter. Static/mock CI is not live acceptance. Pending: provider and SDK acceptance, cross-host installation tests, nested archived skill discovery audit, authenticated evidence, multi-model dispatch and budget enforcement. Knowledge integration and engineering intelligence are future work. See [roadmap](ROADMAP.md) and [developer guide](docs/DEVELOPER-GUIDE.md).
