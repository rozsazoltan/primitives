# Architecture review checklist

Use this before approving a design, an ADR or a significant brownfield change. Tick only what evidence supports; an unchecked line becomes an explicit risk or follow-up, not hidden debt.

## Context and constraints

- [ ] Problem, primary users/flows and non-goals are written down.
- [ ] Team ownership, skills, timeline, budget, compliance and runtime/hosting constraints are explicit.
- [ ] Top quality attributes are ranked and written as measurable scenarios.
- [ ] Brownfield hidden constraints (cron jobs, triggers, imports, manual steps, undocumented contracts) are inventoried with owners.
- [ ] Assumptions have an owner and a verification trigger; blocking unknowns were resolved before committing.

## Boundaries and data

- [ ] Modules/boundaries follow business capabilities, ownership and consistency needs, not just layer names.
- [ ] Each module/component has one clear data owner; no cross-boundary writes to another module's tables.
- [ ] Shared code is limited to stable, domain-neutral utilities/contracts; no "common" dumping ground.
- [ ] Public APIs/events have explicit contracts, version/compatibility rules and an error model.
- [ ] Service extraction has a measured driver plus operational readiness; otherwise it stays a module in the monolith.
- [ ] Data classification, retention, deletion, residency and backup/restore requirements are stated.

## Frontend and interfaces

- [ ] Rendering mode (server-rendered, Inertia/SSR, SPA, static/progressive) follows product/SEO/offline/team constraints.
- [ ] Server state, UI state and shared client state are separated; global stores exist only where needed.
- [ ] Component contracts (props/events/slots or typed props) and composable ownership are clear.
- [ ] Compile-time shared types are not mistaken for runtime validation; trust boundaries validate/parse input.
- [ ] Performance budget and accessibility expectations are acceptance criteria, not post-launch wishes.

## Reliability, concurrency and security

- [ ] Failure table names crisp failure modes, user/business impact, detection, mitigation and recovery owner.
- [ ] Transactions are short; invariants are enforced close to data and concurrency races have tests/constraints.
- [ ] Required effects survive a crash between database commit and queue publication. Replaying a delivery does not repeat the business effect.
- [ ] For each cross-language decision, a shared fixture proves the invariant and a counterexample identifies where the analogy stops.
- [ ] External calls set timeouts/cancellation; retries are bounded, safe and observable; webhooks verify signatures/replays.
- [ ] Async runtimes never block executor threads; concurrency/atomicity choices are deliberate.
- [ ] Authorization is checked per request/record; input validation, output encoding, secret handling and audit logging cover trust boundaries.
- [ ] Caches have invalidation/staleness rules and a safe fallback; backups have a tested restore path.

## Delivery, operations and cost

- [ ] One primary runtime/deployment story fits team capability; operational ownership is named.
- [ ] Deployment is repeatable; environment config/secrets are external; rollback path is known and tested.
- [ ] Schema migrations are backward compatible (expand/contract) where zero downtime matters; failure behavior is considered.
- [ ] Logs, metrics and traces tie to top quality scenarios; alerts are actionable and owned.
- [ ] Infrastructure/vendor cost drivers and review triggers are documented.
- [ ] A backup restore and a migration rollback have been rehearsed before relying on them.

## Verification and change safety

- [ ] Every critical invariant/quality scenario maps to executable evidence (unit, integration, architecture, contract, concurrency, smoke, load).
- [ ] Static analysis/typecheck, lint, tests and build run in CI with a frozen dependency install.
- [ ] Fast local checks exist and failures are explained; no flaky test is silently ignored.
- [ ] Delivery is split into thin vertical slices with acceptance checks and a gate for the next slice.
- [ ] Risky/irreversible changes have feature flags, canary/shadow/staged rollout or an explicit approval step.
- [ ] Deferred technology/optimization has a measurable revisit trigger, not an indefinite "later".

## Decisions and evolution

- [ ] Consequential decisions are recorded as small ADRs with context, alternatives, consequences and revisit triggers.
- [ ] Decision status/owners are current; superseded ADRs link to replacements.
- [ ] Dependencies/runtimes/frameworks have an upgrade and vulnerability-response policy aligned with project versions.
- [ ] Repository conventions and verification commands are documented where contributors and agents can find them.
- [ ] Automation/agent permissions match risk: routine checks can gate; security, destructive, external and production actions need human approval.

## Red flags: stop and reconsider

- No user, success measure or constraint; only a technology preference.
- Multiple services, message brokers or a new language before a measured driver and operational readiness exist.
- A custom framework/abstraction rebuilding features the chosen framework already provides.
- Distributed transactions or cross-service database access with no consistent ownership/contract.
- Type annotations trusted as runtime validation for API/form/file input.
- Queue/job side effects fired before commit, missing idempotency or no dead-letter/observability path.
- "Temporary" shared schema or dual writes with no migration/removal plan.
- Tests assert only happy paths; concurrency/security/auth failures are unverified.
- Production data migrations without backup/restore or rollback rehearsal.
- Architecture described only in a stale diagram/spec; no ADRs or executable guardrails.
- Named practitioner citations used to close a trade-off instead of local constraints and evidence.
