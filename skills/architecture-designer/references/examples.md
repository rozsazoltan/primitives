# Worked example: from constraints to ADRs

Two related scenarios show how to apply the process. The numbers are illustrative planning inputs, not benchmarks; replace them with measured project facts. For a filled record, public contract payloads and machine-checkable offline-sync outcomes, see [concrete examples](../examples/README.md).

## Scenario A — greenfield field-service booking platform

A 25-person regional service company wants customers to book technicians online and dispatchers to assign jobs from a shared board. Current booking is phone/email; 20k bookings/month, peak around 100 requests/second, EU customer data, one payment provider and an email/SMS provider. The team has five Laravel developers, three Vue/TypeScript developers and one Rust-curious engineer; one part-time operations owner; 12 weeks to first release.

### 1. Design brief

- **Primary flow:** customer chooses a service, location and time. The system holds a specific eligible technician's fixed slot, requests payment authorization and confirms only after success. Dispatchers may reassign later.
- **Core invariant:** at most one active hold or confirmed booking per technician and UTC start. Slots are fixed, non-overlapping intervals on a common grid. Variable durations require an overlap constraint or a different capacity model.
- **Non-goals for v1:** dynamic route optimization, native mobile app, multi-region active-active, custom payment processing.
- **Constraints:** EU data residency; no dedicated SRE; team knows Laravel and Vue; must ship in 12 weeks; existing accounting system remains system of record for invoices.
- **Data/trust boundaries:** customer PII, addresses, payment tokens handled by provider; booking records and audit trail in primary database; accounting integration is outbound only.

### 2. Ranked quality scenarios

| Priority | Scenario | Target/verification |
| --- | --- | --- |
| 1 | Concurrent booking attempts for the same technician and slot never produce two confirmed bookings | Database-backed concurrency integration test, unique constraint/serialized transaction |
| 2 | Booking creation stays responsive at peak | p95 < 400 ms at 100 req/s for booking create (excluding payment provider time); load test against production-like staging |
| 3 | Payment provider outage does not lose accepted requests | Persist a pending hold, expose its expiry, retry safely and reconcile ambiguous provider results |
| 4 | EU data and access control | PII/tokens in approved region; role-based policies; logs exclude card data; audit access |
| 5 | Operations fit a small team | One primary deployable + managed services; rollback in minutes; restore drill success |

Latency and operational simplicity outrank dynamic dispatch optimization. If the booking flow cannot stay within budget even without route optimization, a separate Rust path would not fix the primary bottleneck.

### 3. Options considered

| Option | Shape | Strengths | Costs/risks |
| --- | --- | --- | --- |
| **A (chosen)** | Modular monolith: Laravel 13/PHP 8.5, Inertia + Vue 3/TS admin and booking pages, managed PostgreSQL, framework queue worker, managed Redis/cache; one deployable unit | Fastest team delivery, framework conventions for auth/validation/policies/queues/Inertia, one operational model, easy transactions for booking invariant | Tight coupling to Laravel; scaling is whole app; queue worker shares release cadence |
| B | Laravel JSON API + separate Vue SPA + shared TS client package | Clear API boundary, independent frontend deploy | Duplicate auth/validation/prop contracts, more moving parts and package/release overhead for a small team, longer 12-week path |
| C | Services now: Laravel booking, Rust dispatch engine, Vue frontend | Independent scaling, Rust experiment | Distributed transactions/ops/observability burden before measured need; small team cannot support it; Rust beta integration risk |

**Decision:** Option A. Use Inertia's server-driven pages to keep routing/auth/validation in Laravel and Vue for rich client interactions. Extract Rust later only for a measured CPU-intensive dispatch optimization, not on the critical booking path. The service-extraction gate is recorded in ADR-004.

### 4. Boundaries and data ownership

| Module | Owns | Public entry points/events | Notes |
| --- | --- | --- | --- |
| Bookings | `bookings`, reservable slots, holds and assignments | Reserve, expire, confirm and reassign actions; `BookingConfirmed` event | Owns the double-booking invariant and transaction boundary |
| Customers | Customer profile/contact data, addresses | Customer actions/queries | No direct reads of booking tables |
| Dispatch | Technician roster and eligibility | Publishes eligible slots; requests reassignment through Bookings | The board cannot change a reservation directly |
| Billing | Payment attempt/ledger references, provider webhooks | Payment authorization/refund actions | Accounting remains external; outbound sync only |
| Notifications | Notification templates/log, outbound email/SMS attempts | Consumes booking/payment events | Idempotent jobs keyed by event ID |

Rule: modules may call each other's public application services or react to domain events, but must not query or write another module's tables/models directly. Modules are folders/namespaces and service providers in the monolith, not separate deployments.

### 5. Runtime flows

**Create booking (synchronous path):**

1. Inertia/HTTP request validates slot request and authenticates customer.
2. Authorization policy verifies customer can book for the selected location/account.
3. Use a prepublished slot with `technician_id NOT NULL`, `starts_at NOT NULL` and `UNIQUE (technician_id, starts_at)`. A nullable technician would allow multiple unassigned rows under [PostgreSQL's default uniqueness rules](https://www.postgresql.org/docs/current/ddl-constraints.html).
4. In one transaction insert the pending booking, conditionally claim the eligible slot where its holder is null and write `PaymentRequested` to the outbox. Include tenant, location and service eligibility in the claim. If no row changes, roll back and return a conflict. Persist a unique customer-scoped command key so a duplicate request can recover its original result.
5. Return the committed pending state. A relay publishes the outbox event. Billing authorizes outside the transaction using a stable provider key, records the result and emits its own durable event.
6. On success, confirm only if this booking still holds the unexpired slot. Record `BookingConfirmed` in the same transaction. Expiry releases only the matching hold. Reconcile or void a late authorization; never take a slot back from another customer.

**Notifications and accounting sync:** relay committed events, acknowledge publication only after broker acceptance and expect duplicates after a crash. Consumers deduplicate by event ID in the transaction that applies local changes. External calls need provider idempotency or reconciliation. Verify webhook signatures before recording provider event IDs. Bound retries, record attempts and expose exhausted work to operators.

**Dispatch board:** Vue displays typed server props and owns only local filters and selection. Reassignment is one Bookings transaction: lock both slots in stable order, verify the booking still owns the original and the target remains eligible and free, then move the claim. On conflict, retain the original and refresh the board.

### 6. Failure, concurrency and security notes

| Concern | Design response |
| --- | --- |
| Double booking race | Unique slot inventory plus atomic conditional claim; return conflict only when capacity is unavailable |
| Payment provider slow/down | Explicit timeout/cancellation; booking state supports pending payment; queued retry/notification; visible operational alert |
| Duplicate notification/webhook | Idempotency key per event; provider signature verification; unique processed-event table/log |
| Queue backlog/poison job | Queue metrics, bounded retries, dead-letter/failed jobs screen with owner; alert before user-visible delays |
| PII exposure | Policies per record/action; field-level minimization; no sensitive payloads in logs; EU storage/backup region; audit admin access |
| Frontend type drift | Server validation is authoritative; generated/checked Inertia prop types plus runtime guards for non-trusted browser data; `vue-tsc` and build in CI |
| Accounting API outage | Outbound job queue with retry; accounting is not on booking path; reconciliation report for failed sync |

### 7. Deployment and operations

- Runtime: managed PostgreSQL (EU region), managed Redis for queue/cache, app instances behind managed load balancer, background queue worker as a separate process but same release artifact. Start with conventional PHP-FPM deployment; evaluate Laravel Octane only after profiling shows request bootstrap overhead matters.
- Environments: local, staging (production-like), production. Secrets injected from secret manager; no `.env` secrets in images.
- Migrations: expand/contract; deploy backward-compatible schema first, run backfill/verify, remove old columns in later release. Backups/PITR enabled; restore rehearsal before launch and quarterly.
- Observability: structured logs with request/booking IDs; metrics for booking p95/error rate, queue depth/failures, payment provider latency/5xx, slot-conflict rate; traces across request→payment→jobs. Alerts tied to quality scenarios with named owner.
- CI gates: code format (`vendor/bin/pint --test`), PHPStan/Larastan, Pest tests including architecture tests, `vue-tsc --noEmit`, Vitest, frontend build, migration smoke test. Deploy only after checks pass; rollback keeps prior artifact and database compatibility.

### 8. Verification plan

| Risk | Executable evidence |
| --- | --- |
| Double booking | Race two independent connections on one slot. Assert one owner, one payment request and no orphan booking. Race expiry against late success too. |
| Authorization/validation | Policy tests, Form Request validation tests, negative cases |
| Module boundaries | Pest architecture tests enforcing strict types, expected module namespaces, no cross-module model imports |
| Frontend behavior | Vitest + Vue Test Utils for composables/components; `vue-tsc`; one browser smoke test for the booking flow against staging |
| Queue/idempotency | Kill the request process immediately after commit and the relay just after publication. Restart, replay and verify one business effect and a drained outbox. |
| Migration/deploy | Staging migration + rollback rehearsal, restore test documented with actual restore timestamp |
| Performance | Load test at expected peak against staging; p95 compared with 400 ms budget; track on dashboard |
| Security | Policy negative tests, webhook signature test, dependency audit, log/PII review before launch |

### 9. ADRs

- **ADR-001 — Modular monolith as primary deployable.** Context: small team, 12-week launch, strong transactional invariant. Decision: one Laravel application organized by business modules. Consequences: simple transactions/ops; whole-app scaling. Revisit when a module needs independent scaling/compliance/ownership and operational prerequisites exist.
- **ADR-002 — Inertia + Vue 3/TypeScript for UI.** Context: Laravel team, rich admin board, no mobile/third-party API requirement yet. Decision: Inertia server-driven pages with Vue components and TypeScript. Consequences: fewer duplicate API/validation contracts; coupling to Laravel. Revisit if external/public/mobile clients need a stable standalone API.
- **ADR-003 — Transactional outbox.** Payment and notification work must survive a process crash. An after-commit callback alone can be lost. Store the intent with the change, relay asynchronously and deduplicate each effect. Monitor oldest pending age and assign replay ownership. Revisit polling if lag exceeds the delivery budget. See [AWS's failure analysis](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).
- **ADR-004 — Defer Rust dispatch engine; isolate future optimization.** Context: no measured CPU bottleneck; team new to Rust; Laravel Rust beta. Decision: build dispatch in Laravel; future Rust CLI/service consumes versioned read-only snapshots/contracts out of the critical path. Consequences: lower launch risk; dispatch optimization constrained to available data. Revisit when route optimization p95 exceeds target or CPU profiling shows > 70% sustained on dispatch, and Rust operational ownership exists.
- **ADR-005 — PostgreSQL as authoritative store, no separate analytics store.** Context: low volume, simple reporting needs. Decision: use framework migrations/constraints in one primary DB; keep external accounting as its own owner. Consequences: reporting queries share load initially; revisit when analytics queries affect booking latency or retention/reporting requirements diverge.

### 10. Delivery slices and gates

| Slice | Delivers | Exit evidence |
| --- | --- | --- |
| 1. Walking skeleton | Laravel app, Vue/Inertia page, CI, staging deploy, health check | Deployed staging page, CI green, rollback rehearsed |
| 2. Booking core | Customer booking form, authorization, slot uniqueness constraint, tests | Concurrent duplicate test passes; error handling/audit logged |
| 3. Payment and notifications | Payment provider adapter, webhook idempotency, outbox relay | Crash/retry tests, provider sandbox smoke, failed-job screen |
| 4. Dispatch board | Vue board/filters/assignment endpoints and types | Vitest/typecheck/build pass; browser smoke; accessibility check |
| 5. Hardening | Load test, backup restore, alerts, runbook, dependency/upgrade notes | Metrics vs budgets, restored backup recorded, owner signs off |
| 6. Deferred optimization gate | Evaluate Rust CLI spike only if trigger fires | ADR update with measured evidence before implementation |

## Scenario B — brownfield evolution

An existing five-year-old Laravel Blade application handles orders and invoicing. It has MySQL triggers, a nightly cron import, untested billing rules and a team that wants to "rewrite the admin in Vue and move analytics to Rust". Discovery finds:

- Two spreadsheets and a cron job update tax fields outside the application.
- The billing trigger duplicates logic in PHP; some reports depend on its side effects.
- The frontend has no JS test/typecheck baseline and some jQuery plugins.
- Analytics queries slow production during peak, but batch load is low and one report is genuinely slow due to a missing index/query.

Instead of a big-bang rewrite:

1. **Make hidden constraints visible.** Document triggers/cron/imports with owners; add characterization tests around current billing/order behavior and a production query dashboard. Freeze unrelated refactors.
2. **Fix the measured bottleneck first.** Compare grouped SQL and bounded application aggregation against the same snapshot. Check join fan-out against the [PostgreSQL aggregate guidance](https://www.postgresql.org/docs/current/tutorial-agg.html) before trusting a grouped count. An index cannot fix the wrong result grain. Apply the [cross-stack comparison](cross-stack-decisions.md) before introducing a Rust service.
3. **Evolve the UI incrementally.** Introduce Inertia/Vue/TS for one admin area behind a route/feature flag; keep Blade pages untouched until migrated; add `vue-tsc`, Vitest and component tests from the first migrated route.
4. **Extract a module inside Laravel before a service.** Move one bounded area (for example returns) into a namespace with public actions and architecture tests; preserve existing endpoints/contracts; use ADRs and rollback flags.
5. **Plan data changes as expand/contract.** Keep existing reports working; add new schema fields alongside legacy triggers until consumers migrate; measure and remove old paths deliberately.

**ADR revisit triggers:** analytics report p95 exceeds a declared budget with optimized SQL, data volume makes DB reporting impossible, or migration of one module reaches a clear team ownership boundary. Until then, services/Rust are deferred with explicit evidence to collect.
