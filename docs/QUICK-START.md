# Quick start

Follow [installation](INSTALLATION.md). From checkout, run:
```sh
node bin/eng-workflow-plan.mjs < examples/deep-task.json
node bin/eng-model-plan.mjs < examples/model-input.json
node bin/eng-review.mjs --backend mock --request examples/review-request.json --fixture examples/mock-review.json
```
Expected: deep classification, advisory Core descriptor, completed synthetic review. None proves source correctness or grants permission. No API key or Core required for these examples.

In your host ask: "Use engineering-implement to add a local parameter check. Inspect requirements and risk, propose tests, and request approval for configured verification." For design-only ask "Use engineering-design; do not edit or execute tasks." For review-only ask "Use engineering-review; assess standards and specification against supplied requirements; do not modify code." See [user guide](USER-GUIDE.md).
