# Data flow

```mermaid
sequenceDiagram
 participant A as Agent
 participant P as Adaptive policy
 participant C as Core
 participant R as Reviewer
 participant G as Gate
 A->>P: Inspected facts
 P-->>A: Depth and methods
 A->>C: Approved route descriptor
 C-->>A: Advisory model
 A->>C: Approved task
 C-->>A: Run ID
 A->>R: Approved review material
 R-->>A: Candidate report and snapshot
 A->>A: Assess findings and recollect material
 A->>C: Current evidence
 C-->>A: Evidence envelope
 A->>G: Policy, evidence, review, assessments, binding
 G-->>A: Advisory status
```

Ordering is illustrative, not a fixed runtime. No implicit approvals. Read-only tasks omit execution and delivery gate. See [design](../../DESIGN.md).
