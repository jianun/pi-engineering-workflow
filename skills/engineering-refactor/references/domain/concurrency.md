# Concurrency

Document thread affinity, shared mutable state, synchronization and lock ordering. Trace happens-before relationships; atomics do not automatically protect compound invariants. Prefer short serialized state transitions and bounded workers for blocking I/O when appropriate. Avoid invoking unknown callbacks while holding locks unless the contract proves safety. Check reentrancy, cancellation, queue saturation, starvation and shutdown joins. Never assume a callback runs on the caller thread.

Evidence: identify conflicting accesses and missing synchronization, or a feasible lock cycle. Test with controlled barriers or manual executors; stress tests and sanitizers supplement rather than prove correctness.
