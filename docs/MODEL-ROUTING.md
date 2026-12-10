# Adaptive model routing

Core owns model registry and routing. Inspected Core main src/model.rs, src/advanced_model.rs and src/main.rs. Use existing approved routing.json, not a duplicate registry. Core advanced policy fields: allowed_providers, models (provider, model, tier, thinking, enabled, context_tokens, tools), rules (name, roles, risks, tags, tier), default_tier, max_failures. Tiers fast/balanced/deep. Core requires deep for high risk and review/debug even at low risk. First matching rule, capability and optional inventory filtering, upward-only fallback. No price or budget enforcement.

eng-model-plan accepts JSON stdin with schemaVersion 1, facts (adaptive classifier input), role (primary, architect, implementer, debugger, reviewer, standards_reviewer, specification_reviewer, verifier, tester, documenter), estimatedContextTokens (nonnegative integer), requiresTools (boolean), optional inventory (provider/model pairs). It returns descriptor for Core. Example:

```sh
eng-model-plan < model-input.json > model-plan.json
eng route-advanced "$HOME/.config/engineering-core/routing.json" "$(jq -c .descriptor model-plan.json)" > core-route.json
jq --slurpfile r core-route.json '. + {coreRoute:$r[0]}' model-input.json | eng-model-plan
```

Second evaluation validates response shape, role/risk, mandatory floor and supplied inventory. It does not authenticate Core or prove policy compliance. No execution of Core by adapter; host must authorize CLI. No automatic model switch or provider call. Inventory is caller supplied, not authentication proof. Explicit approval of endpoint, provider, model, data scope and cost required before transmission. Thinking is advisory; host/backend may not support it. Current HTTP reviewer does not transmit thinking settings. Parallel/design calls share one model and backend; separate approved invocations can use different models but are not a combined multi-model result. Budget enforcement, actual model switching, per-axis/per-designer routing, provider acceptance and retry integration remain future work. No Core or Guard changes.
