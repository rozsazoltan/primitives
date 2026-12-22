# Architecture design process

Use this guide after or alongside [discovery.md](discovery.md). The output is a set of justified decisions, boundaries, verification steps and delivery slices — not a prescribed diagram.

## 1. Frame the problem and options

Inputs: the design brief, ranked quality scenarios, constraints, data classification and known existing-system behavior. If a missing fact could reverse the decision, ask; otherwise state an assumption and its verification trigger.

Always generate at least two real options, including extending the existing system or doing the simplest monolith. Avoid strawmen. For each option capture:

- What changes for users, team, data and operations.
- Which quality scenarios it satisfies or worsens.
- Delivery path and migration cost.
- Operating cost, failure modes and exit/reversal cost.
- What evidence is needed before committing.

| Criterion (weight) | Option A: modular monolith | Option B: extracted service | Option C: buy/managed |
| --- | --- | --- | --- |
| Delivery speed (3) |  |  |  |
| Team fit (3) |  |  |  |
| Peak latency/scaling (2) |  |  |  |
| Operability and on-call (3) |  |  |  |
| Compliance/isolation (2) |  |  |  |
| Cost and exit cost (2) |  |  |  |

Weights and 1–5 ratings are communication tools, not false precision. State the decisive trade-off in prose. A technology is not selected because it is current or interesting; name the constraint it satisfies.

## 2. Draw the context and runtime flows

- **Context:** users/roles, the system, external systems, data stores and trust boundaries. Note which flows are synchronous on the user path.
- **Core runtime flow:** for each critical action, trace request → authentication/authorization → validation → domain rule → transaction → persistence → events/jobs → response. Mark where failure is visible to the user.
- **Async flow:** producer, durable handoff point, worker, retry/dead-letter path, idempotency key and observability. Do not draw a queue if a synchronous call is simpler and fast enough.
- **Data flow:** authoritative source, copies/read models/caches, update trigger, stale-data window and retention.

Keep the diagram reproducible from text in the repository (Mermaid or a short list of nodes/edges is enough). Prefer current flows over aspirational future architecture.

## 3. Boundaries, ownership and contracts

Boundaries should follow ownership, change cadence, consistency needs and failure domains rather than arbitrary layers.

- Start with a modular monolith: modules grouped by business capability (for example Booking, Customer, Dispatch, Billing, Notifications), each owning its tables and public entry points.
- A module may expose domain actions/services or queries to other modules; it must not rely on another module's internal models, tables or private helpers. Enforce with architecture tests and review.
- Use domain events for cross-module reactions that can be eventual; call a public application service when the caller needs an immediate answer or transaction.
- Place invariants inside the domain boundary and back them with database constraints where possible (uniqueness, foreign key, check). Application checks alone race under concurrency.
- Define contracts explicitly: request/response shape, error taxonomy, authentication, idempotency, versioning and compatibility policy. Contract tests or schema checks should fail when either side drifts.
- Keep shared code small and stable: domain-neutral utilities, generated contracts and design tokens. Avoid a shared "common" package that becomes a coupling point for unrelated domains.

### Service extraction test

Extract a module into a separate service only when at least one primary driver is real and measurable:

- A subsystem must scale or fail independently in a way the monolith cannot address cleanly.
- Compliance, security or data-residency rules require isolated deployment/storage/access.
- A separate team needs an independent release cadence or ownership boundary that cannot be represented in the monolith.
- A different runtime is justified by a measured workload (for example CPU-heavy numerical work, strict latency or binary/system integration).

And the team must be ready for the cost: versioned contracts, deployment automation, health checks, logs/metrics/traces, on-call, local development, data migration and failure testing. If those are missing, keep the module in-process and write the revisit trigger.

### Frontend and client boundaries

- Choose rendering/distribution mode from product constraints: server-rendered views, progressive enhancement, Inertia-style integrated pages, SPA or SSR. Vue's own guidance is explicitly progressive; do not make an SPA by default.
- Separate **server state** (owned by the API/backend, cached with clear invalidation) from **UI state** and truly **global client state**. Use local component state for local concerns; a store only for shared, cross-route state.
- Organize components by feature/route, with shared primitives only when reuse is real. Props/events or slots define component contracts; composables own reusable stateful logic.
- Type sharing across backend/frontend is compile-time documentation, not runtime validation. Validate boundary data or generate/verify contracts; keep one authoritative schema source if both sides duplicate types.
- Set Web performance budgets (initial payload, interaction latency, asset size) and accessibility expectations as acceptance criteria, not afterthoughts.

### Repository and package layout

Choose a monorepo only when packages are developed/released together and one CI story is simpler than coordinating separate repositories. Keep independent libraries/CLIs in their own packages with explicit exports and ownership. A package boundary without a versioned public API or consumer tests is just a folder.

## 4. Reliability, consistency, concurrency and security

Write a failure table before selecting reliability patterns:

| Component | Failure mode | User/business impact | Detection | Mitigation | Recovery/runbook |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

- **Transactions:** keep transactional scope small, place invariants close to the data, and test race conditions (double booking, duplicate payment, concurrent edits) with real database/constraint behavior where it matters.
- **Async work:** decide whether loss is acceptable. After-commit dispatch prevents early visibility but leaves a crash window. For required effects, persist an outbox row with the business write or prove atomic enqueue. Expect duplicate deliveries, use idempotent consumers, bound retries, quarantine poison messages and preserve order where required.
- **External calls:** set timeouts and cancellation propagation; retry only safe/idempotent operations; verify webhook signatures and replay protection; respect vendor rate limits; degrade gracefully when possible.
- **State and caches:** define authoritative storage first. A cache needs a staleness/invalidations policy and a correct fallback; it is not a data-ownership decision.
- **Concurrency:** minimize shared mutable state. In async runtimes, never block executor threads with CPU-heavy or blocking I/O; isolate with dedicated pools/threads/processes. In Rust/unsafe code, document invariants and test memory/lock behavior deliberately.
- **Security and privacy:** authenticate every request and authorize each resource/action; validate at the trust boundary and encode output for its context; least-privilege credentials; secrets outside source; encrypt sensitive data in transit/at rest as required; audit sensitive actions; keep logs free of secrets/PII; plan dependency/license/vulnerability and supply-chain response. Threat-model the highest-risk flow with the team rather than listing generic concerns.

## 5. Deployment, operations and cost

- Choose hosting/runtime that fits team capability and constraints. Managed services reduce operational load when their limits/costs are acceptable; self-hosting requires explicit ownership, patching and on-call.
- Keep environments reproducible. Configuration comes from environment/secret management; no environment-specific code paths without tests.
- Plan migrations as expand/contract when zero-downtime matters: add compatible schema, deploy code, backfill/verify, remove old path in a later release. Test rollback and migration failure behavior.
- Define health/readiness signals, structured logs, metrics and traces tied to the top quality scenarios. Alerts should be actionable and owned; dashboards should distinguish user impact from host noise.
- Back up every irreplaceable data store and schedule restore tests (a backup that has never been restored is unverified). Define RPO/RTO and incident escalation.
- Estimate baseline and growth cost, including egress/storage, observability and third-party APIs. Record the cost driver that triggers review.

## 6. Verification strategy and delivery slices

Map every important quality scenario to executable evidence:

| Risk/scenario | Evidence |
| --- | --- |
| Domain invariant / edge case | Unit tests, property/table tests where useful |
| HTTP/API contract and authorization | Feature/integration tests, policy tests |
| Module boundary | Architecture tests, static analysis, dependency rules |
| Concurrent booking/payment | Database-backed concurrency or integration test |
| Frontend interaction/type contract | Typecheck, component/composable tests, browser smoke test |
| Queue/retry/idempotency | Job tests with fake time/transport; integration for dead-letter path |
| Deployment/migration | Staging smoke test, rollback drill, migration test |
| Performance/capacity | Measured baseline against budget on representative hardware |
| Security/privacy | Threat-model review, dependency scan, access test, log/PII check |

Deliver in thin vertical slices that produce user value and working checks, for example:

1. Walking skeleton: repository, CI, one vertical path end-to-end, deploy + health check.
2. Core invariant and happy path with authorization/validation/tests.
3. Secondary paths, failure handling, retries/idempotency and monitoring.
4. UX/performance/accessibility pass with measured evidence.
5. Operability hardening: restore drill, alerts, documentation, upgrade policy.
6. Deferred optimization (for example separate runtime/service) only when its trigger metric fires.

Each slice lists acceptance checks, rollback/recovery and the decision gate for the next slice.

## 7. Record decisions and revisit triggers

Use small ADRs in the repository (for example `docs/adr/0001-...md`). One decision per file; supersede rather than edit history.

```markdown
# ADR-000N: <decision title>

- Status: proposed | accepted | superseded by ADR-XXXX
- Date: YYYY-MM-DD
- Owners: <names/teams>
- Revisit when: <measurable trigger, dependency change or date>

## Context
Forces, constraints, quality scenarios and evidence.

## Decision
What we will do and where it applies.

## Alternatives considered
Viable options, why rejected and what would change the choice.

## Consequences
Positive and negative outcomes, migration cost, operational burden, risks accepted.

## Verification
Tests, metrics, rollout/rollback plan and follow-up work.
```

At review time, check that decisions still match observed load, incidents, team ownership and dependency versions. Retire obsolete architecture before it becomes accidental legacy.
