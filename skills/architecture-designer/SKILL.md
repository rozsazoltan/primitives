---
name: architecture-designer
description: Use when designing, reviewing or evolving software architecture, comparing stacks or planning a migration. Translate practitioner lessons across PHP, Rust, Vue and JS/TS into data ownership, failure contracts, verification plans and small ADRs.
---

# Architecture Designer

Sources checked 2026-12-22. This is a process skill, not a stack mandate: constraints, existing code and measured needs outrank any pattern or practitioner preference. Verify APIs and version claims in the current project before applying an example.

## Core stance

- Start with people, constraints, quality scenarios and data ownership. Architecture is the set of decisions that are expensive to change later, plus the reasoning and evidence recorded around them.
- Prefer the simplest architecture that meets current requirements with a credible path to change. A modular monolith is the default; extract a service only when independent deployment, scaling, compliance or team ownership justifies the operating cost.
- Follow the ecosystem's grain: use framework conventions and built-in features before inventing a parallel abstraction. Use explicit types and domain modeling where they encode invariants, and runtime validation at trust boundaries.
- Make hidden constraints visible and executable: repository conventions, static analysis, architecture tests, contract tests, runbooks, CI checks and reproducible environments are part of the architecture, not cleanup after it.
- Record consequential decisions as small ADRs with context, alternatives, consequences and revisit triggers. Supersede decisions; do not rewrite history to look omniscient.
- Deliver in thin vertical slices and validate risky assumptions early. Prefer reversible choices until evidence supports an irreversible commitment.
- Design for both humans and agents: explicit conventions and guardrails help contributors and automation make safe changes. Automated checks gate routine work; irreversible, external or security-sensitive actions still need human approval.
- Do not cite a named practitioner as an authority to end debate. State the principle, its source, the local trade-off and what evidence would change your mind.
- For a cross-stack decision, name the invariant, compare mechanisms in both runtimes and specify one shared acceptance test plus one case where the analogy breaks.
- Primary guidance comes from official docs, release notes and named practitioners; the author's archived Stack Overflow answers and repository conventions are optional historical evidence, not authority. Verify current APIs and record the installed baseline before applying them.

## Choose the load path

Read only the row that matches the decision; do not preload every reference. Use official docs and practitioner sources for claims, and verify API behavior against the target project before recommending it.

| Task | Read first |
| --- | --- |
| Requirements, constraints, quality attributes, data and brownfield discovery | [references/discovery.md](references/discovery.md) |
| End-to-end design workflow, decision matrix, failure analysis, ADR and delivery plan | [references/design-process.md](references/design-process.md) |
| Moving a pattern between languages, Laravel PHP to Rust, shared contracts and counterexamples | [references/cross-stack-decisions.md](references/cross-stack-decisions.md) |
| Source-backed principles from Taylor Otwell, Evan You, Anthony Fu, Nuno Maduro, Brent Roose and Rust/TypeScript/testing practitioners | [references/practitioner-principles.md](references/practitioner-principles.md) |
| Complete worked example: greenfield booking platform and brownfield evolution | [references/examples.md](references/examples.md) |
| Design review rubric and red flags | [references/checklist.md](references/checklist.md) |
| Verified links and attribution | [references/sources.md](references/sources.md) |

## Choose the mode

| Situation | Approach |
| --- | --- |
| **Greenfield** | Run discovery, sketch at least two viable options, select the smallest complete baseline, define boundaries and verification, then slice delivery. |
| **Brownfield** | Treat the repository as incomplete documentation: observe behavior, tests, data flows and operational constraints before proposing changes; evolve in reversible steps. |
| **Review** | Compare the actual system and evidence against stated constraints; separate correctness/security risks from style preferences and name the decision each finding affects. |
| **Targeted decision** | Run only the affected part of discovery and process, but still record alternatives, consequences and a revisit trigger. |

## Expected output

A useful architecture answer contains: the constraints and top quality scenarios; a boundary/data ownership view; key runtime flows and failure handling; deployment and operations notes; verification evidence/plan; an ADR list with decisions and revisit triggers; open questions and assumptions. Do not produce a diagram-only answer when decisions remain unmade.

## Revisit a decision

When a runtime, provider or framework changes, read the ADR's original constraint and compare the old and new contracts. Re-run the shared fixture and failure drill before changing the recommendation. Update the source date, record any changed assumptions and link a superseding ADR if the decision changes. A new release alone is not evidence that a migration pays off.
