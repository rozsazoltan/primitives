# Practitioner principles, curated and contextualized

For each principle, test whether it applies outside its original ecosystem using the [cross-stack decisions](cross-stack-decisions.md). Start with a failure you need to prevent, not a list of people to emulate.

These are paraphrased design lessons drawn from public writing listed in [sources.md](sources.md), checked 2026-12-22. They are not universal laws or substitutes for project evidence. Each section states the source's context, how to apply the idea and where it should not be pushed.

## Taylor Otwell — Laravel

**Sources:** "A letter to the Laravel community" (2026-12-01), "Introducing Laravel Rust" (2026-12-01), Laravel Podcast "Laravel Beyond PHP".

**Principles**

- **Framework as a coherent philosophy, not a bag of libraries.** Laravel's value comes from batteries-included defaults, conventions, guardrails and craft; a language is treated as an implementation detail of that philosophy. Choose the framework's built-in path before recreating routing, auth, validation, queues or testing helpers.
- **Idiomatic in each language, not a blind port.** Laravel Rust is hand-curated for Rust with an async Axum/Tokio core, compiler guardrails and Rust conventions. When moving a pattern across languages, preserve the user-facing philosophy while respecting that language's ownership, typing and runtime model.
- **Productive defaults with escape hatches.** Conventions should make the common path fast and safe; drop to explicit configuration/custom code where a real boundary or constraint demands it, and document why.

**Apply when:** choosing the primary application framework, deciding whether a platform capability should be built or used, porting conventions across ecosystems, reviewing a Laravel change that fights the framework grain.

**Limits:** Laravel Rust is beta with explicit pre-1.0 breaking-change risk; do not present it as stable parity. Framework conventions do not excuse missing domain invariants, authorization or runtime validation, and a framework is not automatically the right choice for a CPU-bound or non-web workload.

## Evan You — Vue

**Sources:** "Ways of Using Vue", "Composition API FAQ", Vue Point 3.5 release post.

**Principles**

- **Progressive, incremental adoption.** Vue explicitly supports multiple ways of building an app — from enhancing a server-rendered page to a full SPA, SSR or static site — and rejects a one-size-fits-all architecture. Choose the rendering and state model from product and team constraints.
- **Composition API for reusable, typed logic.** Composition API improves logic reuse, code organization and TypeScript inference by composing small reactive functions; Options API remains valid where it fits an existing component. Organize by feature/composable rather than forcing patterns from another framework.
- **Measure and improve internals without making migration brittle.** Vue 3.5's reactivity refactor reduced memory use and improved large reactive arrays while keeping the programming model familiar. Performance work should target measured hot paths and preserve clear migration guidance.

**Apply when:** choosing SPA vs SSR vs integrated/server-rendered UI, defining component/composable boundaries, planning a frontend upgrade or performance pass.

**Limits:** Vue's flexibility means architecture must still be decided explicitly; "any way works" is not a system boundary. Composition API is not a reason for global state everywhere, and framework reactivity does not replace server-side validation.

## Anthony Fu — VueUse, tooling and ecosystem design

**Sources:** "Categorize Your Dependencies", "Async, Sync, in Between", "Move on to ESM-only", "Epoch Semantic Versioning", "Pluggable, Extensible, and Playful DevTools".

**Principles**

- **Categorize dependencies beyond runtime vs dev.** Different dependency boundaries (browser, Node, CLI, build, peer, optional, type-only) affect bundling, install cost, security and API coupling. Treat dependency placement as a design decision with a context table, not an afterthought.
- **Take async/sync function coloring seriously.** Sync and async APIs impose different contracts on callers. When an API must support both, explore adapter/bridging patterns deliberately; be aware that projects such as quansync are experiments, not automatic requirements.
- **Make package/module format a deliberate migration.** ESM-only simplifies modern packages and removes dual-package hazards, but target audience, Node/browser support, dependency graph and compatibility promises decide timing. Migrate new packages earlier; existing packages need a documented path.
- **Version meaning should be explicit.** Epoch Semantic Versioning is a proposal for clarifying breaking changes (especially around 0.x); it is not a standard you can assume consumers understand. Write release notes and compatibility guarantees that stand on their own.
- **Make implicit state visible; design extensible tools.** DevTools can expose hidden state and behavior so developers can reason about the system. Prefer observable boundaries/adapters that let tools and tests inspect what the system is doing.

**Apply when:** making package/dependency choices, designing module formats and upgrade policies, building developer tools or debugging visibility, deciding API sync/async shape.

**Limits:** quansync and Epoch SemVer are exploratory; verify adoption before depending on them. Devtools do not compensate for missing tests or unclear domain boundaries.

## Nuno Maduro — Laravel, Pest and the software factory

**Sources:** "What Is a Software Factory?", Pest documentation (Why Pest, Arch Testing, Type Coverage, Mutation Testing, Writing Tests).

**Principles**

- **Automate repeatable work with guardrails, not blind trust.** The software-factory concept describes automations and agents triaging issues, reproducing bugs, opening PRs and verifying changes against repository conventions, architecture, commands and tests; human review remains important for risk and judgment.
- **Tests express intent and protect structure.** Pest's expressive syntax and architecture tests turn design rules into executable checks (strict typing, no debug calls, model/module conventions). Type coverage and mutation testing help find untested type/runtime gaps when ordinary coverage is misleading.
- **Repository conventions are part of the architecture.** Clear commands, contribution rules, test suites and boundaries are context the team — and automated contributors — need before changing code.

**Apply when:** designing CI/automation, agent-ready repositories, test architecture and guardrails for contributions.

**Limits:** Automation cannot decide product trade-offs or approve security-sensitive/high-blast-radius changes. Do not add metrics (coverage percentages, mutation score) as targets without judging their value; slow checks are not free quality.

## Brent Roose — SQL and application work

In the [first replay](https://stitcher.io/blog/processing-11-million-rows), changing how records were read and committed reduced work per event. In [the follow-up](https://stitcher.io/blog/11-million-rows-in-seconds), combining counters in PHP reduced repeated database updates. Compare one grouped SQL statement with bounded application aggregation when decoding or order rules require it. Measure the same input, output and durability. Do not turn a single Tempest experiment into a throughput promise for Laravel or Rust.

## Rust practitioners and Cargo

**Sources:** Cargo Contributor Guide design principles; The Rust Programming Language Book; Niko Matsakis's "baby steps" writing and "The borrow checker within"; Mara Bos's *Rust Atomics and Locks*; Jon Gjengset's *Rust for Rustaceans*.

**Principles**

- **Make invariants explicit and compiler-enforced.** Ownership, lifetimes, enums, newtypes and exhaustive matching let the type system reject invalid states and races. Use explicit domain types instead of primitive soup when mistakes are costly.
- **Evolve in small, reviewable steps.** Niko Matsakis's writing and Rust's release process favor incremental improvements with clear motivations. Complex systems and language features are safer when changed in testable slices.
- **Keep the toolchain focused and stable.** Cargo's design principles prioritize the canonical Rust workflow, constrain Cargo's scope (it is not a general-purpose build system) and value backwards compatibility, treating breaking changes as exceptions with explicit judgment.
- **Concurrency deserves explicit reasoning.** Safe abstractions over threads, channels and atomics must match the memory model and failure requirements; do not copy concurrency patterns without understanding ordering, cancellation and blocking behavior.
- **Design crates and APIs as products.** Rust for Rustaceans covers idiomatic API, abstraction and boundary design beyond syntax; public APIs should be hard to misuse and documented with their invariants.

**Apply when:** deciding whether Rust fits a workload, defining Rust module/crate boundaries, handling performance/concurrency-sensitive parts, designing stable library APIs.

**Limits:** Rust's guarantees do not prevent logic bugs, deadlocks or bad architecture; `unsafe` requires proof and tests. Do not add Rust to a stack for prestige — adopt it when measured CPU, reliability, memory, binary or systems constraints justify the integration and operational cost. Laravel Rust remains beta as noted above.

## TypeScript and JavaScript practitioners

**Sources:** TypeScript Design Goals; TS 7.1 announcement; Matt Pocock posts; Josh Goldberg "If I Wrote a Linter"; Marius Schulz TypeScript posts; Addy Osmani brownfield/agentic articles.

**Principles**

- **Types catch static errors; they do not guarantee soundness or runtime safety.** TypeScript's stated goals include static error detection, structuring large programs, no runtime overhead and alignment with ECMAScript; explicit non-goals include a provably sound type system, runtime type information and an end-to-end build pipeline. Validate external input at runtime and keep types aligned with JS semantics.
- **Declare public return types; avoid surprising runtime constructs.** Matt Pocock argues for explicit return types on exported/top-level functions (with reasonable JSX component exceptions) and warns that TypeScript enums introduce runtime objects and reverse-mapping surprises compared with unions/const objects.
- **Tooling should be fast by default and clear about developer experience.** Josh Goldberg's linter design series argues for straightforward rule authoring, built-in TypeScript awareness, deduplication across tools and pragmatic performance trade-offs. Configure checks to catch real defects rather than fight formatting.
- **Use precise narrowing and assertions intentionally.** Marius Schulz's writing on assertion functions, optional chaining and const assertions illustrates how TypeScript tracks control flow and literal types; prefer narrow guards and `satisfies` over broad casts, and remember assertions can be abused.
- **Brownfield architecture is about hidden constraints.** Addy Osmani observes that older repositories are not complete descriptions of behavior; institutional knowledge, legacy services and operational expectations live outside the tree. Make constraints visible and cheap changes trustworthy before automating or rewriting.
- **Quality for agentic work lives in harnesses and constraints.** Addy Osmani argues review alone cannot scale to all generated code; tests, deterministic constraints, environments and feedback loops around agents matter. That supports executable architecture checks, not unsupervised production changes.

**Apply when:** defining TypeScript/JavaScript package boundaries, strictness and lint rules, planning brownfield refactors, making a repository agent-friendly.

**Limits:** TypeScript is not a validation library; lint rules are not architecture. Agentic constraints reduce risk but require maintenance and human judgment for ambiguous or high-impact decisions.

## Architecture decision records — Michael Nygard

**Source:** "Documenting Architecture Decisions" (2011); ADR community resources.

**Principles**

- Agile architecture decisions are made incrementally, not all at the beginning. Large specification documents go stale and rarely get read; small modular records are easier to maintain and review.
- Each record captures context, the decision and its consequences, with a status/date so future readers know whether it is still active or superseded.
- The record explains **why**; code and diagrams show **what**. Preserve superseded decisions as history and link the replacement.

**Apply when:** choosing a framework/runtime, data-store boundary, service split, API compatibility policy, module ownership or a significant migration path.

## Reconciling principles

| Tension | Working resolution |
| --- | --- |
| Framework conventions vs explicit typing/architecture | Use framework conventions at delivery edges; make domain invariants and module boundaries explicit in types/tests. |
| Modular monolith vs services | Default to modular monolith; extract only with a measured driver and operational readiness, recorded in an ADR. |
| Type safety vs runtime boundary | Use static types for design; validate at every untrusted boundary and test real failure cases. |
| Automation vs human judgment | Automate deterministic checks/triage; require human approval for security, destructive, external or irreversible decisions. |
| Backward compatibility vs clean simplification | Prefer compatible evolution; make breaking changes explicit with migration notes, versioning and a rollout/rollback plan. |
| Performance vs simplicity | Measure the real bottleneck against a quality scenario before adding caches, separate runtimes or concurrency complexity. |
