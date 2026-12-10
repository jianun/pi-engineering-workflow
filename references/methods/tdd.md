# Behavioral test-driven development

Entry: implementation or regression fix with a meaningful observable test seam. Read pinned tdd/SKILL.md, tests.md and mocking.md under ../../upstream/matt/skills/engineering/tdd/.

Agree seams and what each catches or misses before writing tests. Existing approved seams can be reused; new consequential seams need confirmation. Use project glossary and ADRs. Prefer real internal modules, local substitutes and external-boundary fakes; inject clocks, randomness or transport where justified. Avoid private-method tests, internal call-order assertions unless contractually observable, tautological expected values and horizontal slicing.

For each vertical slice:
1. Select one accepted behavior and independent expected outcome.
2. Write one behavioral test and run the approved configured Engineering Core task. Record task ID, source state, terminal status and assertion evidence. RED requires the intended failure, not a compile error, unrelated failure or timeout.
3. Implement only enough behavior to satisfy the test. Run the configured task again. GREEN requires actual passing test evidence for the new source state.
4. Repeat for the next behavior. Refactor only after a green baseline, during review, and rerun relevant tests.

If a test cannot be executed or no correct seam exists, record the reason and missing evidence; do not label the cycle complete. Do not invent task names or bypass approval. A build-only result cannot establish GREEN. See evidence.md.

Exit: each claimed slice has RED/GREEN evidence or explicit deviation, and relevant final verification is current.
