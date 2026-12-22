# Discovery: constraints before diagrams

Use this guide to turn a request into a design brief. Timebox discovery to the decisions at hand: ask about unknowns that could change the architecture, record smaller unknowns as assumptions with an owner and a verification trigger.

## 1. Product, users and scope

- What problem does the system solve, for whom, and what must happen for the user to succeed?
- What are the primary flows and invariants (for example "a slot cannot be booked twice", "an invoice total is immutable after issue")?
- What is explicitly out of scope for the first release? Write non-goals where reviewers will see them.
- What are the measurable success signals: conversion, booking completion time, error rate, manual steps removed, revenue or support cost?
- Who operates or supports the system, and what can they realistically handle at launch?

## 2. Team, delivery and budget constraints

- How many people own the system, what skills do they have, how are they split and where are they located/time-zoned?
- What is the deadline and cost profile? Which decisions are reversible later, and which would be costly to undo?
- What existing systems, contracts, data, vendors or integrations must be preserved?
- What deployment environment and procurement constraints exist (cloud/on-prem, region, managed services, budget ceilings, offline/network limits)?

## 3. Quality attributes as scenarios

Architecture quality is contextual: rank the top three to five attributes and write them as testable scenarios. "Fast" is not a scenario; "booking creation completes under 400 ms at p95 for 100 requests/second" is.

| Attribute | Scenario wording |
| --- | --- |
| Availability | When dependency X fails, core booking reads continue for Y minutes with stale/limited data |
| Latency | Under peak load N, operation X completes at p95 within T |
| Consistency | Concurrent requests for the same slot never produce two confirmed bookings |
| Durability and recovery | After corruption at time T, at most N minutes of data is lost and service is restored within R |
| Security and privacy | Sensitive field X is accessible only to role Y and stored only in region Z; audit retained for N years |
| Accessibility/usability | A keyboard or screen-reader user completes the primary flow without a pointer |
| Cost | Steady-state infrastructure and support stay under budget B at 12-month volume |
| Operability | A routine deploy can be rolled back within X minutes without data loss |

Force rank the attributes. If every attribute is "critical", the team has not made a trade-off; identify what will be sacrificed first.

## 4. Data and trust boundaries

- What data is authoritative, who owns it, where does it live and who can read/write it?
- What is the lifecycle: creation, update, retention, archive, deletion and legal hold?
- Which fields are personal, financial, health or otherwise sensitive? What compliance regime applies, and where may data be processed?
- What are the volume and growth estimates for read-heavy versus write-heavy paths? Use order-of-magnitude numbers and note the source.
- How is schema change deployed with zero or limited downtime? What happens when a migration fails halfway?
- What data can be reconstructed from sources, and what requires backups? When was restore last tested?

## 5. External integrations and failure boundaries

- List every external dependency (payment, email, SMS, SSO, map, storage, message broker, internal service) and whether it is synchronous on a critical path.
- What are its timeout/retry/idempotency semantics, rate limits, webhook replay behavior and sandbox availability?
- What happens when it is down or slow: can the user continue, queue work, or see a clear recovery path?
- Who is accountable for vendor failure and what observable signal indicates it?

## 6. Runtime, operations and security constraints

- Browser/mobile support, offline needs, expected session length and accessibility requirements.
- Hosting regions, network topology, secrets management, identity provider, audit requirements and data residency.
- Deployment cadence, environment count, release approval, rollback mechanism and feature-flag availability.
- Observability needs: structured logs, metrics, traces, dashboards, alert ownership and on-call response.
- Backup/restore objectives (RPO/RTO) and disaster recovery expectations.
- Dependency policy: licenses, update cadence, vulnerability response, supply-chain and package registry constraints.

## 7. Brownfield reality check

In an existing system, the repository is not the whole truth. Interview owners and operators, then verify:

- Which behaviors do users/customers rely on that are not documented or tested?
- Which background jobs, database triggers, cron entries, spreadsheets, manual ops steps and external scripts touch the same data?
- What is the current test/CI/typecheck baseline, and which failures are known/tolerated?
- Where are performance bottlenecks, incidents, flaky tests, deploys that need heroics or manual recovery?
- What is safe to change cheaply, and what needs characterization tests, dual-write/read comparison or a feature flag before touching?
- Which parts of the system should not be changed at all during this effort?

Record hidden constraints as findings with source and owner. Do not assume rewriting a module erases the old behavior contracts.

## 8. Human and agent workflow

- Where do conventions live: README, framework conventions, ADRs, style guides, architecture tests and task-specific skills?
- Which commands verify a change, and who owns failures when checks disagree?
- What work is safe to automate (formatting, dependency updates, issue triage, scaffolding, routine tests, PR checks) and which needs human approval (auth changes, migrations, secrets, external actions, production deploys, destructive operations)?
- What context do new contributors and coding agents need first: project map, domain glossary, local setup, test commands, known constraints?

## Assumption and unknown log

| Assumption or question | Current answer/source | Owner | Impact if wrong | How and when to verify |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

Do not stall on low-impact unknowns. Choose a reversible default, label it as an assumption and attach a verification trigger.

## One-page design brief template

```markdown
# Design brief: <project or change>

## Problem and primary flow
<one paragraph; link issues/designs>

## Scope and non-goals
- In scope:
- Out of scope:

## Constraints
Team, timeline, budget, runtime/hosting, compliance, legacy contracts.

## Ranked quality scenarios
1.
2.
3.

## Data and trust boundaries
Owners, sensitive fields, retention, external systems.

## Delivery and operations
Release cadence, environments, rollback, monitoring, on-call/ownership.

## Open assumptions
| Assumption | Owner | Verification trigger |
```

## Discovery red flags

- No named user or success measure, only a technology wish.
- A service/technology choice arrives before constraints and quality scenarios.
- "High availability, strong consistency, low latency and zero cost" with no priority.
- No owner for data, deployments or incidents.
- Brownfield change proposed without inventorying cron jobs, triggers, integrations and operational procedures.
