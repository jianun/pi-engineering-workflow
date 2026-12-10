# Android HAL

Identify the actual interface technology (AIDL, HIDL or other), version, transport and project contract. Check blocking versus asynchronous calls, Binder thread-pool constraints, callback registration, client death and multiple-client isolation. Avoid blocking a Binder thread indefinitely. Do not hold internal locks across remote calls without a proven contract. Handle transport failure separately from application failure. Preserve interface compatibility and permissions. Verify teardown while callbacks are in flight.

Test registration, duplicate registration, death, unregister, concurrent clients and service restart. Use project-approved tooling; do not infer Android API availability from host compiler support.
