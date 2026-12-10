# Cross-agent Core integration

Source contract inspected: public engineering-core main, Cargo.toml version 1.5.1 (blob 305c23c5534aa3d3f52f5ad0093f66e06e075cfc), src/main.rs (blob f75e9b7dbbee5d1b2d7f6eec3907118b21de9150), README.md (blob 73a0795b37e1c6724439d03c1a72f392265a6905). README heading is older than Cargo version. See https://github.com/jianun/engineering-core.

Pi native tools remain preferred when available. OpenCode, Codex, Claude Code and other shell-capable hosts use the portable evidence method, subject to their own permission policy. No new execution wrapper, duplicate trust store or task manager. CLI trust is configuration approval, not per-run human consent. Host confirmation is required separately. Preview recheck is not atomic; do not claim parity with native digest-bound approval. Where the host cannot enforce required approval, delegate execution to the human. Never use CLI as fallback after a denial. No automatic trust or environment lifecycle. CLI hosts have no Pi background notification; report run ID and query on explicit follow-up.

The Core CLI is Linux-supported; macOS CLI builds but runner is Linux-only per Core documentation. Agent portability is not OS portability. The current integration is advisory instructions, not a security boundary. No Core changes. Live acceptance on each host remains pending.

## Acceptance matrix

For each host: discover configured module, inspect context and preview, decline a run and confirm no start, approve a trusted synthetic build, capture exact run ID, return while pending, query terminal state, edit source and observe stale evidence, test missing trust and missing Core, reject unsupported schema, ensure coverage not started implicitly, ensure native denial never falls back to CLI. Use synthetic non-secret projects only. No claim of live acceptance until recorded.
