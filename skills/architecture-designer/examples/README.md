# Architecture examples and offline-sync fixtures

The [offline API reference](../references/offline-api.md) defines the rules. These files apply them to one farrowing-capture scenario without replacing the reference:

- [Filled decision record](decision-record.md) — completed record using [the template](../assets/decision.md).
- [Public API contract examples](public-api.md) — OpenAPI excerpt plus HTTP requests, responses and failures for one contract.
- [Offline sync input and expected outcomes](offline-sync-cases.json) — machine-checkable cases covering retries, changed payloads, 10+10 confirmation, 10 versus 11, automatic versus review-only mode, approval, stale review revision, authorization and provenance.

Run the dependency-free validator from the repository root:

```sh
node skills/architecture-designer/scripts/validate-offline-sync.mjs
```

Pass another fixture path as the first argument to check a modified copy:

```sh
node skills/architecture-designer/scripts/validate-offline-sync.mjs path/to/cases.json
```

The validator derives each outcome from the operation inputs and compares the complete result and retained provenance with `expected`. Any wrong status, total, review state, stored report or provenance entry fails with exit code `1`.
