# [Decision] — [proposed / accepted / supersedes …]

**Owner and date:** […]
**Constraint:** [actor, operation, measured baseline and target, resource budget]
**Invariant:** [what stays true after denial, timeout, retry or concurrent input]

| Option | Evidence and cost | What would rule it out? |
| --- | --- | --- |
| Keep or tune the current design | […] | […] |
| Smallest viable change | […] | […] |

**Choice and consequence:** [trade-off, accountable writer, remaining uncertainty]

## Contract probe

- Given [identity, tenant, permissions, initial durable state and version]
- When [public request, expected response, interruption and replay]
- Then [observable state, side-effect count, information that stays private]
- Counterexample: [where a similar mechanism would break the invariant]

## Delivery

Ship [first reversible slice]. Observe [metric and threshold]. Roll back by
[steps that preserve acknowledged writes]. Revisit when [specific evidence changes].
