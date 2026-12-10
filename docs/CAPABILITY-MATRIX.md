# Capability audit — draft

## Scope and evidence

Reviewed Engineering Core main: Cargo.toml (1.5.1), src/main.rs, src/evidence.rs (previous inspection), extensions/engineering-core.ts and extensions/package.json (SDK 1.8.0). Reviewed Workflow alpha.5 commit 66ef6e3f85f298c4f1b02630f7911223fd4972b1: DESIGN.md, engine, adapter, extension and structural tests. Reviewed the separate local safety extension's entry point, design and policy hooks. Its implementation is not reproduced here. SDK session creation and read-only tool factories are documented upstream; exact pinned SDK behavior needs verification. This is a targeted source audit, not an exhaustive inventory or executed test report.

| Capability | Owner | Workflow action |
|---|---|---|
| Context, configuration, environment | Core | Consume public interface |
| Execution, queue, locks, recovery | Core | Reuse approved tools |
| Evidence, fingerprint, dependencies, verdict | Core | Consume, never recalculate |
| Background notifications and verification reminders | Core Pi adapter | Do not duplicate |
| Model routing policy | Core | Reuse recommendation, preserve approval |
| General file and tool safety | Optional Guard | Do not duplicate or weaken |
| Plan mode and handoff | Optional Guard | Respect; never toggle automatically |
| Session creation and lifecycle | Pi SDK | Reuse |
| Engineering methods, domain knowledge | Workflow skills | Retain |
| Consequential decisions | User; Workflow facilitates | Retain advisory method |
| Independent review and design alternatives | Workflow | Add minimal SDK-backed coordination |
| Fixed stage state machine | Workflow candidate | Remove from default path |
| Stage evidence gate | Workflow candidate | Remove duplicate execution gate |
| Session checkpoint | Pi / optional workflow metadata | Remove unless demonstrated need |

## Findings

P0: fixed build/test stages deadlock build-only projects; Core already decides configured-task verification. P0: workflow completion can outlive its evidence; never persist a current verification claim. P1: stage tools add mandatory calls without proving reasoning or review. P1: active intent can survive unrelated requests; terminal state prevents automatic classification of later requests. P1: checkpoint replay and asynchronous advancement need validation; avoid unnecessary state. P1: plan-mode interaction and tool annotations require live compatibility tests. P1: Core's own guidance already covers task ordering, bounded repairs and read-only requests. Keep its execution guidance authoritative.

No source code or configuration from private repositories is included. No tests executed in this audit.
