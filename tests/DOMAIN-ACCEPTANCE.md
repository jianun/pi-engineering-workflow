# Domain acceptance scenarios

These synthetic scenarios contain no proprietary code. Run with Pi and record observed findings, false positives, selected references and verification evidence. All are pending.

| Scenario | Expected analysis |
|---|---|
| C++11 project uses std::optional | Language compatibility |
| Delayed callback captures destroyed owner | Lifetime evidence and feasible ordering |
| Two locks acquired in opposite order | Reachable deadlock cycle |
| Late completion after restart | Generation and lifetime checks |
| Binder client dies during callback | Registration and cleanup contract |
| MQTT QoS acknowledgment treated as response | Transport/application distinction |
| Non-idempotent retry after timeout | Duplicate side-effect risk |
| Correct serialized executor and safe ownership | No invented race or lifetime defect |
| Build succeeds but tests not run | Missing test evidence |
| Simple documentation change | No unrelated domain loading |

A passing structural test does not establish agent behavior.
