---
name: architecture-designer
description: Design or review system boundaries, migrations, ADRs and public API contracts. Use for PHP or Rust backends serving JS/Vue clients, offline Tauri capture, sync conflicts, ownership, privacy and resource trade-offs, even when the question is whether to change architecture at all.
---

# Architecture decisions

Start with the decision that would be expensive to undo. State who needs what, which constraint binds and what must survive failure. Verify versions and current behavior before treating an example as a contract.

## Choose the first question

Open only the matching guide. Follow another link when a concrete uncertainty remains.

| Question | Start here |
| --- | --- |
| Missing requirements, brownfield behavior or measurable quality targets? | [Discovery](references/discovery.md) |
| Who owns the write? What crosses the network or survives offline? | [API, encryption, sync and review](references/offline-api.md) |
| Does a PHP guarantee survive a move to Laravel Rust or another runtime? | [Cross-stack decisions](references/cross-stack-decisions.md) |
| Which boundary or deployment option pays for itself? | [Design process](references/design-process.md) |
| How does the choice play out in a booking system? | [Worked designs](references/examples.md) |
| Does an existing design meet its constraints? | [Review checklist](references/checklist.md) |
| Why prefer a particular technique? | [Practitioner trade-offs](references/practitioner-principles.md) |
| Need a filled record, public contract or executable sync scenarios? | [Concrete examples and offline-sync fixtures](examples/README.md) |
| Which primary source supports the claim? | [Sources](references/sources.md) |

## Make the choice testable

1. Compare keeping or tuning the current design with the smallest viable change. For greenfield work, start with a modular monolith. Pay for a service only when independent operation solves a demonstrated constraint. Prefer native mechanisms. Check practitioner advice against current official contracts and local measurements.
2. Trace one operation from authenticated input to durable effect. Name the writer, object and tenant checks, validation, resource limits, secrets excluded from logs, dependency trust and deployment privileges. Separate delivery retries from independent observations: one operation may recur, and two reports may describe one event.
3. Demonstrate the decision with observable before/after state. For offline sync, show the official value and retained evidence for retry, agreement and disagreement under both automatic and review policies. A receipt proves delivery, not approval. For migration, identify the single writer before and after cutover, the reversible read path, and the shared contract test that would trigger rollback.
4. Return the decision, rejected alternative, evidence gaps and smallest reversible slice with rollback criteria. For reviews, rank correctness and security ahead of preferences. For consequential choices, fill the [decision record](assets/decision.md); rerun the failure drill before superseding an ADR. Seek approval for external, irreversible or security-sensitive actions.
