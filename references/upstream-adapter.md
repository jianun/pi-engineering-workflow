# Pi compatibility adapter

Read this reference when applying the local engineering workflows. Upstream entry documents are archived for provenance, not executed.

- Requirements: resolve material decisions in dependency order. Inspect available facts first. Ask the user only about unresolved consequential choices.
- Design: compare interface obligations, hidden complexity, locality and test seams. A second implementation proposal is useful for high-risk changes; do not claim independent proposals without separate sessions.
- Test-first: agree important seams, write one behavioral test, observe the expected failure, implement the minimum behavior and observe success. Use Engineering Core tasks. Distinguish a compilation failure from the intended failing assertion. If test-first is infeasible, document why. Refactoring follows a green baseline.
- Diagnosis: establish a reproducible symptom, minimize it, rank falsifiable hypotheses, test one variable at a time, fix and rerun the original repro. If reproduction is unavailable, report the blocker and distinguish hypotheses from facts.
- Review: resolve a comparison base and include staged, unstaged and untracked changes. Keep Standards and Specification findings separate. Cite the actual project rule or requirement. Missing specification means that axis is unverified. Smells are heuristics, not automatic violations. This package uses self-review; independent parallel subagents are deferred.
- Never call an unavailable Skill or subagent tool, publish issues, commit changes, or bypass Engineering Core approval merely because an upstream document says to do so.

These are local adaptations, not claims of full upstream behavioral equivalence.
