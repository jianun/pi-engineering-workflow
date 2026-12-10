# Engineering Core evidence contract

This is a local advisory adapter, not a runtime API. Discover actual available Engineering Core tools and configured tasks. Use project context and approved build/test execution; if a task returns a run ID, wait or inspect status until terminal. Never bypass approval or directly write the runner mailbox. Do not assume a build script runs tests without inspecting its contract and output.

For each observation record task name, run ID if supplied, source revision or observed working-tree fingerprint if available, terminal status, relevant output and limitation. RED requires the expected failing assertion; GREEN requires executed passing tests. Pending, failed, cancelled, timed out, uncertain or unavailable results cannot establish successful verification. Relevant edits invalidate prior final evidence. If source identity cannot be established, say so. No automatic fingerprint enforcement exists yet.

Use read/search for source exploration and approved project tools for diagnostics. No arbitrary upstream Skill, tracker or subagent tool is assumed. Do not publish, commit, push or restart an environment without authorization. Redact secrets and keep proprietary evidence local.
