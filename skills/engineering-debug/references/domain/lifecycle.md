# Ownership and lifecycle

Map owners, borrowers, callback registrations, timers and worker lifetime. Define start, stop and destruction contracts, including repeated calls and partial initialization. Decide whether stop drains or cancels work. Invalidate stale callbacks using a lifetime-safe state handle and generation where needed; generation alone cannot prevent dereferencing a destroyed object. Unregister callbacks and ensure in-flight work cannot access destroyed state. Avoid self-join and reference cycles.

Scenario: a timeout races with a response and shutdown. Specify the single terminal completion rule and verify all three orderings with deterministic tests.
