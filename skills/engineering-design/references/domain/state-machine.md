# State machines

Define states, events, guards, actions, invariants and illegal-event policy. Use a transition table for nontrivial lifecycle changes. Distinguish desired state from observed state. Serialize transitions or explicitly synchronize them. Define duplicate events, out-of-order completions, timeout, restart and recovery. Associate asynchronous completions with their initiating operation or generation. Do not assume every vehicle has the same power-state semantics.

Test every relevant transition, rejected transition and late completion. Verify side effects occur once where required.
