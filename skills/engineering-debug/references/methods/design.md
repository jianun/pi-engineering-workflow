# Deep modules and alternative interfaces

Entry: new or changed interface, architectural friction or high-risk refactor. Read the pinned codebase-design SKILL.md, DEEPENING.md and DESIGN-IT-TWICE.md under ../../upstream/matt/skills/engineering/codebase-design/ before applying this method.

Use Module, Interface, Implementation, Depth, Seam, Adapter, Leverage and Locality consistently. Interface includes invariants, ordering, failure, configuration and performance obligations, not just signatures. Depth is leverage, not line count. Apply the deletion test: would removing the module eliminate complexity or distribute it among callers?

Map callers, responsibilities, dependencies and actual change pressure. Classify dependencies: in-process (direct behavior tests); local-substitutable (real local stand-in, internal seam); remote owned (production and in-memory adapters); true external (mock at the external seam). Do not expose private seams just for tests. A port needs justified variation, not speculative flexibility.

For consequential interface changes frame constraints, dependency categories and a neutral sketch. Explore three materially different designs: minimal entry points, flexibility, common-caller simplicity; add ports/adapters when relevant. With an available independent-session capability use fresh parallel contexts and identical facts, but distinct briefs. Otherwise generate sequential alternatives and label them non-independent. Each proposal includes interface, usage, hidden complexity, dependencies, failure/ownership/threading contracts and trade-offs. Compare depth, locality, seam placement, compatibility and runtime risks; recommend one or a justified hybrid. Obtain approval for consequential unresolved choices.

For deepening, establish behavior tests at the new interface before retiring redundant shallow tests. Preserve distinct coverage and project-required traceability; never delete tests solely because they are old. This is a local safeguard.

Exit: chosen design, alternatives, contracts, test seams and acceptance criteria, or blocked decision. No implementation in design-only scope.

Optional portable CLI: use `eng-review --strategy design --backend http --request FILE --allow-send` only after explicit approval of all calls, model, endpoint and material. Use a private request file or stdin. Treat outputs as candidates, not confirmed findings or chosen design. If unavailable, use the documented non-independent fallback. See host permission rules; never bypass denial.
