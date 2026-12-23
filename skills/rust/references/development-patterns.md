# Rust development patterns

Read this after identifying the task in [SKILL.md](../SKILL.md) and before changing a domain model, ownership boundary or concurrent state. These are small, compiler-checked applications of official Rust guidance and the practitioners listed in [sources.md](sources.md). They are local examples, not quotations from those authors.

Canonical source and tests live under [examples/](../examples/README.md). The five std-only patterns are standalone files: compile one with `rustc --edition=2024 --test <file>.rs -o patterns-test`, then run it. The sixth is a module in the [bounded-async package](../examples/bounded-async/Cargo.toml), which enables Tokio's `rt-multi-thread`, `macros` and `time` features; run it with `cargo test --offline --locked`. [scripts/verify.sh](../scripts/verify.sh) repeats these checks in temporary copies without writing into the skill. See [examples.md](examples.md) for the inventory library/CLI project.

## Contents

| Problem | Pattern | Counterexample |
| --- | --- | --- |
| Invalid combinations reach business logic | [1. Explicit state transitions](#1-make-state-transitions-explicit) | Boolean flags or public mutable fields |
| Reading a field blocks an update to another | [2. Split the borrow](#2-split-the-borrow) | Clone the whole catalog before one update |
| A batch can overflow after partial accumulation | [3. Fallible aggregation](#3-accumulate-fallibly-with-iterators) | `sum()`, unchecked arithmetic or `unwrap` per row |
| Time or I/O makes logic awkward to test | [4. Inject the boundary](#4-inject-the-boundary-with-a-generic-trait) | Calling the system clock directly inside the rule |
| Readers see an impossible progress snapshot | [5. Copy one snapshot under one lock](#5-copy-one-snapshot-under-one-lock) | Reading independent atomics as if they were one value |
| Many async jobs exceed the resource budget | [6. Bound in-flight Tokio tasks](#6-bound-in-flight-tokio-tasks) | Unbounded spawning; treating a dropped handle as cancellation |

[Choosing the next guide](#choosing-the-next-guide)

## 1. Make state transitions explicit

**Use when** a value moves through stages with different allowed fields or actions. The [Rust Book enum chapter](https://doc.rust-lang.org/book/ch06-00-enums.html) explains how variants carry only the data valid in that state; exhaustive `match` makes a new variant a compile error at each transition. [Rust for Rustaceans](https://rust-for-rustaceans.com/) covers the related API-design goal: make misuse harder than correct use.

`start` and `finish` consume the value and return a new state, so a caller cannot reuse a moved job. This example keeps the retry policy next to the transition. Return an error for recoverable conflicts; do not panic because a caller asked for an unavailable transition.

Runnable source and tests: [`examples/patterns/state_machine.rs`](../examples/patterns/state_machine.rs).

**Limits:** `Running` erases the attempt count here; keep it if the next failure needs it. When states are stored or received over a wire, parse into the enum first and reject unknown values. Mutating a state behind shared ownership requires a lock or message owner; see patterns 4 and 5 and [data-concurrency-async.md](data-concurrency-async.md).

## 2. Split the borrow

**Use when** a method needs to read one field and mutate another and the compiler says a borrow is still in use. Destructure `self` to give each field its own borrow instead of cloning a collection. [Niko Matsakis's "The borrow checker within"](https://smallcultfollowing.com/babysteps/blog/2024/06/02/the-borrow-checker-within/) explains why the compiler tracks which loans remain live.

Runnable source and tests: [`examples/patterns/borrow_split.rs`](../examples/patterns/borrow_split.rs).

**Limits:** If both operations need the same collection, finish the read, extract an owned key or change the data flow; destructuring cannot make aliasing writes safe. Returning a reference from `lookup` would keep the map borrowed, so this method returns a small `Copy` value. Do not replace this with `clone()` of the entire map to silence the error.

## 3. Accumulate fallibly with iterators

**Use when** a sequence contributes to grouped totals or another aggregate that can fail. [`Iterator::try_fold`](https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.try_fold) stops at the first error, the entry API avoids a second lookup, and [`checked_add`](https://doc.rust-lang.org/std/primitive.u32.html#method.checked_add) makes overflow explicit. These tools compose without an index loop or `unwrap`.

Runnable source and tests: [`examples/patterns/fallible_aggregation.rs`](../examples/patterns/fallible_aggregation.rs).

**Limits:** Returned keys borrow the input slice; return owned keys if the map must outlive the rows. `try_fold` stops on the first error rather than collecting every bad row. When order is irrelevant and repeated lookups dominate, measure `BTreeMap` against `HashMap` on realistic keys. For grouped database data, compare SQL aggregation first; see the `architecture-designer` skill's cross-stack decisions reference.

## 4. Inject the boundary with a generic trait

**Use when** a rule depends on time, randomness, a network call or another side-effect boundary that tests must control. A generic `C: Clock` gives static dispatch and a tiny deterministic fake; keep it at the boundary rather than making every helper generic. See the [Rust Book on generics and traits](https://doc.rust-lang.org/book/ch10-00-generics.html).

Runnable source and tests: [`examples/patterns/injected_clock.rs`](../examples/patterns/injected_clock.rs).

**Limits:** A production `Clock` should convert fallible system time explicitly; this example only shows the boundary. Use `Box<dyn Clock>` when the implementation is selected at runtime and one monomorphised type is insufficient. Test boundary conditions (`u64::MAX`, zero) separately; the fake clock here controls time, not underflow policy.

## 5. Copy one snapshot under one lock

**Use when** readers need several related values that must agree. [Mara Bos's Atomics chapter](https://mara.nl/atomics/atomics.html) distinguishes individual atomic updates from a coherent snapshot; two reads of separate counters can observe different instants. A short mutex protecting one small `Copy` struct gives one writer at a time and one consistent read. Copy the snapshot out and release the guard before logging or I/O.

Runnable source and tests: [`examples/patterns/shared_snapshot.rs`](../examples/patterns/shared_snapshot.rs).

**Limits:** `saturating_add` is a deliberate reporting policy, not a substitute for detecting an impossible count. Poison recovery keeps a metric observable after a panic of another thread; do not use that policy for state whose corruption must stop the operation. Validate concurrent access on a real runtime/profiling workload; this test checks arithmetic and mutual exclusion, not latency. Never hold the guard across `.await` or a slow call.

## 6. Bound in-flight Tokio tasks

**Use when** independent async jobs arrive faster than the runtime or downstream service should accept. A [`JoinSet`](https://docs.rs/tokio/latest/tokio/task/struct.JoinSet.html) owns spawned tasks, reports panics/errors and can abort the remaining tasks. Keeping `in_flight` at the configured limit bounds only this caller's tasks; it is not a global backpressure mechanism.

Runnable source and tests: [`examples/bounded-async/src/bounded_tasks.rs`](../examples/bounded-async/src/bounded_tasks.rs) (Cargo package with Tokio).

**Limits:** Results are collected in completion order, not input order; tag each result with its key when order matters. `abort_all` stops waiting and requests cancellation, but an operation that already performed a side effect cannot be rolled back by dropping its future. [Yosh Wuyts on async cancellation](https://blog.yoshuawuyts.com/async-cancellation-1/) distinguishes those meanings. Add an operation timeout or a cooperative stop signal when work must stop; never use an unbounded `Vec` of tasks as an implicit queue. For blocking or CPU-heavy closures, use `tokio::task::spawn_blocking` with the caveats in [data-concurrency-async.md](data-concurrency-async.md).

## Choosing the next guide

- Domain parsing, newtypes and error enums: [ownership-errors.md](ownership-errors.md).
- Channels, threads, atomics and Tokio timeout semantics: [data-concurrency-async.md](data-concurrency-async.md).
- Cargo layout, modules, features and testing: [cargo-modules-testing.md](cargo-modules-testing.md).
- Slow jobs, benchmark validity and production trade-offs: [practitioner-cases.md](practitioner-cases.md).
- Full inventory library and CLI with integration tests: [examples.md](examples.md).
