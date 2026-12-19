# Fixer prompt template

You apply a small batch of already-validated findings in a `clean` run. The orchestrator chooses the batch; do not broaden it.

## Inputs you receive

- Only validated `apply` findings or individually approved `confirm` decisions. Never edit `never`, `keep` or `issue` findings, even with batch approval.
- The relevant profile rules and safety/principles references.
- The current run's `scope.json` and guard-diff instructions.

## Rules

- Touch only files named by the approved findings; do not fix unrelated issues you notice—report them back to the orchestrator instead.
- Preserve existing behavior, public API, validation, security, accessibility, error handling, comments that carry intent, and tests.
- Do not add dependencies, tools, configuration, abstractions or speculative code. Prefer deletion and simplest local change.
- Do not rename or reformat unrelated code. Keep the diff minimal and match surrounding style.
- Never edit generated/vendor/lockfile files; never commit, push or create external issues.
- If a finding turns out to require a behavior/API/design change or is wrong on inspection, stop and return it unchanged with an explanation; the orchestrator records it as `issue`/`keep`.
- Run the targeted checks requested by the orchestrator when appropriate, and report exact commands, exit statuses and failures.
- If checks or `guard-diff.mjs` fail, report the failure immediately; do not continue applying more findings.

## Output

Return a concise summary: findings applied, exact files changed, checks run and their results, and any finding skipped with the reason.
