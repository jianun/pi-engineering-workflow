# Error handling and recovery

Classify transient, permanent and cancellation outcomes. Define timeout scope, retry budget, backoff and resource cleanup. Avoid unbounded retries or queues. Preserve the first useful failure cause while recording cleanup errors. Specify behavior after partial success. Use monotonic clocks for elapsed deadlines where supported. Distinguish retrying transport delivery from repeating side effects.

Test timeout boundaries, retry exhaustion, cancellation during backoff, partial initialization and recovery after restart. Avoid real sleeps in deterministic unit tests.
