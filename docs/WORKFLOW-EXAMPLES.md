# Engineering examples

All scenarios are synthetic, not actual execution records. Classification depends on inspected facts; models are approved Core recommendations, not fixed names.

| Scenario | Depth | Method and acceptance |
|---|---|---|
| Comment correction | Quick if all risks absent | Check diff, no behavior change; report relevant verification |
| Parameter validation | Standard | Define invalid input behavior, RED/GREEN boundary tests, approved build/test |
| Unit test addition | Standard unless proven trivial | Independent oracle, deterministic fixtures, actual test output |
| TaskExecutor cancellation | Deep | Compare ownership/threading alternatives, cancellation race and terminal completion tests |
| MQTT RequestManager | Deep | Correlation, deadline, duplicate response, reconnect and idempotency tests |
| Android HAL callback | Deep | Binder death, reentrancy, lifetime and late callback tests |
| hostapd lifecycle | Deep | Partial initialization, stop/start ordering, stale generation and failure recovery |
| Docker Android build | Depends on change | Inspect initialized environment, preview build, approve, capture run ID, follow up |
| Independent review | Depends on risk | Pin scope, approve material, assess findings, recompute verdict |
| Delivery gate | Project policy | Fresh evidence, required tasks, scope binding, advisory ready only |

## Worked offline example
```sh
node bin/eng-workflow-plan.mjs < examples/deep-task.json
node bin/eng-model-plan.mjs < examples/model-input.json
node bin/eng-review.mjs --backend mock --request examples/review-request.json --fixture examples/mock-review.json
```
The first example represents a synthetic cancellation change. Deep requires alternatives and design approval, behavioral tests, independent review and delivery gate. The mock review is only a CLI smoke test, not independent evidence and not a parallel report accepted by verdict.

## Live review and delivery sequence
After explicit approval of endpoint, model, scope and cost, run eng-review --strategy parallel --scope full --backend http --allow-send --request private-request.json > review.json. Use eng-review-verdict with review and empty assessments to obtain IDs; verify each finding, then submit assessments and freshly reconstructed currentRequest. Obtain Core evidence after final edits. Construct binding with project, deliveryScope, assessor, evidence, coreFingerprint, reportDigest and materialDigest; check actual correspondence. Submit to gate with approved policy. Do not fabricate ready or reuse stale inputs. See [gate](QUALITY-GATE.md).
