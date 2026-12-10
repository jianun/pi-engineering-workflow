# Requirements and decision tree

Entry: unclear requirements or consequential design choices; explicit grilling requests always use the full interview.

1. Read the project glossary, relevant ADRs, existing contracts and original request. Separate facts from decisions. Investigate facts with available read-only tools; use a fresh research session only if supported.
2. Maintain a decision tree: identifier, question, prerequisites, evidence, recommended answer, status and accepted answer. Identify the frontier of unresolved decisions whose prerequisites are settled.
3. Present numbered frontier questions with a recommended answer and consequences. Wait for answers in full interview mode. Recompute the frontier after each round; do not assume answers to dependent questions.
4. For ordinary implementation, existing explicit decisions and low-risk reversible defaults may be recorded without an interview. Material unresolved choices block affected implementation. This is a local adaptation, not upstream grilling equivalence.
5. Translate accepted decisions into observable acceptance criteria and exclusions. Ask for confirmation before acting on a full interview result.

Exit: accepted decision tree and criteria, or explicit blocked decisions. Do not confuse a guessed requirement with an accepted one.
