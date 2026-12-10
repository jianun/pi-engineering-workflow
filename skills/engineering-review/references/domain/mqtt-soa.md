# MQTT and service-oriented interfaces

Identify MQTT version, QoS, session settings, broker behavior and application protocol. A transport acknowledgment is not proof of application completion. Define request correlation, deadline, duplicate handling and terminal completion. Retry only with an explicit idempotency or deduplication contract. Distinguish retained state from transient events. Reconcile desired subscriptions with broker state after reconnect according to session semantics. Separate physical connection ownership from logical endpoint ownership when sharing transport.

Test disconnect during pending requests, reconnect, duplicate and late replies, stale retained state, subscription removal and shutdown. Do not claim exactly-once application behavior from QoS alone.
