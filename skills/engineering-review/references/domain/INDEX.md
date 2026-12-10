# Domain reference selection

Load only references relevant to the actual change. These are advisory engineering heuristics, not certified automotive standards. Project contracts, language level and approved safety requirements take precedence.

| Trigger | Reference |
|---|---|
| C++ changes | cpp.md |
| Threads, locks, executors | concurrency.md |
| Callbacks, shutdown, timers | lifecycle.md |
| Power modes, transitions | state-machine.md |
| Binder, HAL, client death | android-hal.md |
| MQTT, request/response, subscriptions | mqtt-soa.md |
| Failure, timeout, retry | recovery.md |
| Test design and verification | testing.md |
| Module boundaries and dependencies | architecture.md |

For high-risk changes identify applicable references before design and revisit them during review. Do not load unrelated material. Record concrete findings, not checklist counts.
