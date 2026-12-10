# Evidence-led diagnosis

Entry: defect, intermittent failure or performance regression. Read pinned diagnosing-bugs/SKILL.md under ../../upstream/matt/skills/engineering/diagnosing-bugs/.

1. Build a tight feedback loop that detects the exact symptom. Prefer a failing behavioral test, then approved CLI/harness, trace replay, differential or controlled stress test. Record invocation/task ID, redacted output, duration and reproducibility. For intermittent bugs record trial count and observed failure rate. For performance use comparable measurements. No confirmed root-cause claim without evidence.
2. Reproduce and minimize: remove one input or condition at a time, rerun, retain the smallest useful reproducer. If no loop is possible, report attempts and request missing access or redacted artifacts; stop the full diagnosis workflow rather than guessing a fix.
3. Rank three to five falsifiable hypotheses with predictions. Present them before probing; user feedback can rerank. Do not require a response unless authorization or a material decision is needed.
4. Test one variable at a time using approved debugger, targeted logs or controlled harness. Tag temporary instrumentation. Record prediction, observation and hypothesis disposition. Never disclose secrets. Do not run destructive bisect or production instrumentation without approval.
5. At a correct seam create a regression test before the fix; observe intended RED, implement minimal fix, observe GREEN, rerun original reproducer. If no correct seam exists, report the architectural gap and verification limitation.
6. Remove temporary probes and harnesses unless explicitly retained. Rerun affected tests after cleanup. Record confirmed cause and remaining uncertainty; do not commit without authorization.

Human-in-the-loop fallback: the archived shell template is illustrative only. Use a user-visible terminal or ask for redacted observations; never collect credentials, assume interactive stdin, or run it through a noninteractive build runner.

Exit: original symptom resolved with evidence, regression result and cleanup, or explicit incomplete diagnosis.
