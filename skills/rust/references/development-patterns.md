# Rust development patterns

Read this after identifying the task in [SKILL.md](../SKILL.md) and before changing a domain model, ownership boundary or concurrent state. These are small, compiler-checked applications of official Rust guidance and the practitioners listed in [sources.md](sources.md). They are local examples, not quotations from those authors.

Each Rust block is a standalone file: save it as `patterns.rs`, run `rustc --edition=2024 --test patterns.rs -o patterns-test`, then `./patterns-test`. The Tokio block additionally needs the `rt-multi-thread` and `macros` features. See [examples.md](examples.md) for the complete library/CLI project.

| Problem | Pattern | Counterexample |
| --- | --- | --- |
| Invalid combinations reach business logic | [1. Explicit state transitions](#1-make-state-transitions-explicit) | Boolean flags or public mutable fields |
| Reading a field blocks an update to another | [2. Split the borrow](#2-split-the-borrow) | Clone the whole catalog before one update |
| A batch can overflow after partial accumulation | [3. Fallible aggregation](#3-accumulate-fallibly-with-iterators) | `sum()`, unchecked arithmetic or `unwrap` per row |
| Time or I/O makes logic awkward to test | [4. Inject the boundary](#4-inject-the-boundary-with-a-generic-trait) | Calling the system clock directly inside the rule |
| Readers see an impossible progress snapshot | [5. Copy one snapshot under one lock](#5-copy-one-snapshot-under-one-lock) | Reading independent atomics as if they were one value |
| Many async jobs exceed the resource budget | [6. Bound in-flight Tokio tasks](#6-bound-in-flight-tokio-tasks) | Unbounded spawning; treating a dropped handle as cancellation |

## 1. Make state transitions explicit

**Use when** a value moves through stages with different allowed fields or actions. The [Rust Book enum chapter](https://doc.rust-lang.org/book/ch06-00-enums.html) explains how variants carry only the data valid in that state; exhaustive `match` makes a new variant a compile error at each transition. [Rust for Rustaceans](https://rust-for-rustaceans.com/) covers the related API-design goal: make misuse harder than correct use.

`start` and `finish` consume the value and return a new state, so a caller cannot reuse a moved job. This example keeps the retry policy next to the transition. Return an error for recoverable conflicts; do not panic because a caller asked for an unavailable transition.

```rust
mod state_machine {
    #[derive(Debug, PartialEq, Eq)]
    enum Job {
        Queued { id: u32, attempts: u8 },
        Running { id: u32 },
        Done { id: u32 },
    }

    #[derive(Debug, PartialEq, Eq)]
    enum JobError {
        NotQueued,
        AttemptsExhausted,
    }

    impl Job {
        fn start(self) -> Result<Self, JobError> {
            match self {
                Self::Queued { id, attempts } if attempts < 3 => Ok(Self::Running { id }),
                Self::Queued { .. } => Err(JobError::AttemptsExhausted),
                Self::Running { .. } | Self::Done { .. } => Err(JobError::NotQueued),
            }
        }

        fn finish(self) -> Result<Self, JobError> {
            match self {
                Self::Running { id } => Ok(Self::Done { id }),
                Self::Queued { .. } | Self::Done { .. } => Err(JobError::NotQueued),
            }
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn queued_job_can_start_and_finish() {
            let running = Job::Queued { id: 7, attempts: 0 }.start().unwrap();
            assert_eq!(running, Job::Running { id: 7 });
            assert_eq!(running.finish(), Ok(Job::Done { id: 7 }));
        }

        #[test]
        fn terminal_or_running_jobs_cannot_start() {
            assert_eq!(Job::Running { id: 7 }.start(), Err(JobError::NotQueued));
            assert_eq!(Job::Done { id: 7 }.finish(), Err(JobError::NotQueued));
            assert_eq!(
                Job::Queued { id: 7, attempts: 3 }.start(),
                Err(JobError::AttemptsExhausted)
            );
        }
    }
}
```

**Limits:** `Running` erases the attempt count here; keep it if the next failure needs it. When states are stored or received over a wire, parse into the enum first and reject unknown values. Mutating a state behind shared ownership requires a lock or message owner; see patterns 4 and 5 and [data-concurrency-async.md](data-concurrency-async.md).

## 2. Split the borrow

**Use when** a method needs to read one field and mutate another and the compiler says a borrow is still in use. Destructure `self` to give each field its own borrow instead of cloning a collection. [Niko Matsakis's "The borrow checker within"](https://smallcultfollowing.com/babysteps/blog/2024/06/02/the-borrow-checker-within/) explains why the compiler tracks which loans remain live.

```rust
mod borrow_split {
    use std::collections::BTreeMap;

    #[derive(Debug, Default)]
    struct PriceBook {
        prices: BTreeMap<String, u32>,
        lookups: u32,
    }

    impl PriceBook {
        fn lookup(&mut self, sku: &str) -> Option<u32> {
            let Self { prices, lookups } = self;
            let price = *prices.get(sku)?;
            *lookups = lookups.checked_add(1)?;
            Some(price)
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn counts_only_successful_lookups() {
            let mut book = PriceBook {
                prices: BTreeMap::from([("widget-1".to_string(), 5)]),
                lookups: 0,
            };
            assert_eq!(book.lookup("widget-1"), Some(5));
            assert_eq!(book.lookup("missing"), None);
            assert_eq!(book.lookups, 1);
        }
    }
}
```

**Limits:** If both operations need the same collection, finish the read, extract an owned key or change the data flow; destructuring cannot make aliasing writes safe. Returning a reference from `lookup` would keep the map borrowed, so this method returns a small `Copy` value. Do not replace this with `clone()` of the entire map to silence the error.

## 3. Accumulate fallibly with iterators

**Use when** a sequence contributes to grouped totals or another aggregate that can fail. [`Iterator::try_fold`](https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.try_fold) stops at the first error, the entry API avoids a second lookup, and [`checked_add`](https://doc.rust-lang.org/std/primitive.u32.html#method.checked_add) makes overflow explicit. These tools compose without an index loop or `unwrap`.

```rust
mod fallible_aggregation {
    use std::collections::BTreeMap;

    #[derive(Debug, PartialEq, Eq)]
    struct Overflow;

    fn sum_by_key<'a>(rows: &[(&'a str, u32)]) -> Result<BTreeMap<&'a str, u32>, Overflow> {
        rows.iter()
            .try_fold(BTreeMap::new(), |mut totals, &(key, amount)| {
                let total = totals.entry(key).or_insert(0_u32);
                *total = total.checked_add(amount).ok_or(Overflow)?;
                Ok(totals)
            })
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn sums_repeated_keys() {
            let rows = [("a", 2), ("b", 1), ("a", 3)];
            assert_eq!(sum_by_key(&rows), Ok(BTreeMap::from([("a", 5), ("b", 1)])));
        }

        #[test]
        fn rejects_overflow_instead_of_wrapping() {
            let rows = [("a", u32::MAX), ("a", 1)];
            assert_eq!(sum_by_key(&rows), Err(Overflow));
        }
    }
}
```

**Limits:** Returned keys borrow the input slice; return owned keys if the map must outlive the rows. `try_fold` stops on the first error rather than collecting every bad row. When order is irrelevant and repeated lookups dominate, measure `BTreeMap` against `HashMap` on realistic keys. For grouped database data, compare SQL aggregation first; see the [architecture designer](../../architecture-designer/references/cross-stack-decisions.md).

## 4. Inject the boundary with a generic trait

**Use when** a rule depends on time, randomness, a network call or another side-effect boundary that tests must control. A generic `C: Clock` gives static dispatch and a tiny deterministic fake; keep it at the boundary rather than making every helper generic. See the [Rust Book on generics and traits](https://doc.rust-lang.org/book/ch10-00-generics.html).

```rust
mod injected_clock {
    trait Clock {
        fn now_ms(&self) -> u64;
    }

    struct TicketDesk<C> {
        clock: C,
    }

    impl<C: Clock> TicketDesk<C> {
        fn new(clock: C) -> Self {
            Self { clock }
        }

        fn is_overdue(&self, due_ms: u64) -> bool {
            self.clock.now_ms() > due_ms
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        struct FixedClock(u64);

        impl Clock for FixedClock {
            fn now_ms(&self) -> u64 {
                self.0
            }
        }

        #[test]
        fn evaluates_due_time_with_the_injected_clock() {
            let desk = TicketDesk::new(FixedClock(2_000));
            assert!(desk.is_overdue(1_999));
            assert!(!desk.is_overdue(2_000));
        }
    }
}
```

**Limits:** A production `Clock` should convert fallible system time explicitly; this example only shows the boundary. Use `Box<dyn Clock>` when the implementation is selected at runtime and one monomorphised type is insufficient. Test boundary conditions (`u64::MAX`, zero) separately; the fake clock here controls time, not underflow policy.

## 5. Copy one snapshot under one lock

**Use when** readers need several related values that must agree. [Mara Bos's Atomics chapter](https://mara.nl/atomics/atomics.html) distinguishes individual atomic updates from a coherent snapshot; two reads of separate counters can observe different instants. A short mutex protecting one small `Copy` struct gives one writer at a time and one consistent read. Copy the snapshot out and release the guard before logging or I/O.

```rust
mod shared_snapshot {
    use std::sync::Mutex;

    #[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
    struct Snapshot {
        completed: u64,
        elapsed_ms: u64,
    }

    #[derive(Default)]
    struct Metrics {
        inner: Mutex<Snapshot>,
    }

    impl Metrics {
        fn record(&self, elapsed_ms: u64) {
            let mut snapshot = self
                .inner
                .lock()
                .unwrap_or_else(|poisoned| poisoned.into_inner());
            snapshot.completed = snapshot.completed.saturating_add(1);
            snapshot.elapsed_ms = snapshot.elapsed_ms.saturating_add(elapsed_ms);
        }

        fn snapshot(&self) -> Snapshot {
            *self
                .inner
                .lock()
                .unwrap_or_else(|poisoned| poisoned.into_inner())
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn every_snapshot_is_coherent_under_concurrent_writers() {
            let metrics = Metrics::default();
            std::thread::scope(|scope| {
                for _ in 0..4 {
                    scope.spawn(|| {
                        for _ in 0..1_000 {
                            metrics.record(2);
                        }
                    });
                }
            });
            assert_eq!(
                metrics.snapshot(),
                Snapshot {
                    completed: 4_000,
                    elapsed_ms: 8_000,
                }
            );
        }
    }
}
```

**Limits:** `saturating_add` is a deliberate reporting policy, not a substitute for detecting an impossible count. Poison recovery keeps a metric observable after a panic of another thread; do not use that policy for state whose corruption must stop the operation. Validate concurrent access on a real runtime/profiling workload; this test checks arithmetic and mutual exclusion, not latency. Never hold the guard across `.await` or a slow call.

## 6. Bound in-flight Tokio tasks

**Use when** independent async jobs arrive faster than the runtime or downstream service should accept. A [`JoinSet`](https://docs.rs/tokio/latest/tokio/task/struct.JoinSet.html) owns spawned tasks, reports panics/errors and can abort the remaining tasks. Keeping `in_flight` at the configured limit bounds only this caller's tasks; it is not a global backpressure mechanism.

```rust
use tokio::task::JoinSet;

async fn double_all(values: Vec<u32>, limit: usize) -> Result<Vec<u32>, String> {
    if limit == 0 {
        return Err("limit must be positive".to_string());
    }
    let mut values = values.into_iter();
    let mut set = JoinSet::new();
    let mut results = Vec::new();
    let mut in_flight = 0;

    loop {
        while in_flight < limit {
            let Some(value) = values.next() else { break };
            set.spawn(async move { value.checked_mul(2).ok_or("overflow") });
            in_flight += 1;
        }
        if in_flight == 0 {
            return Ok(results);
        }
        match set.join_next().await {
            Some(Ok(Ok(value))) => {
                results.push(value);
                in_flight -= 1;
            }
            Some(Ok(Err(error))) => {
                set.abort_all();
                return Err(error.to_string());
            }
            Some(Err(error)) => {
                set.abort_all();
                return Err(format!("task failed: {error}"));
            }
            None => return Ok(results),
        }
    }
}

#[tokio::test]
async fn doubles_with_bounded_in_flight_tasks() {
    let mut result = double_all(vec![1, 2, 3, 4, 5], 2).await.unwrap();
    result.sort_unstable();
    assert_eq!(result, vec![2, 4, 6, 8, 10]);
}

#[tokio::test]
async fn stops_on_overflow() {
    assert_eq!(
        double_all(vec![u32::MAX], 1).await,
        Err("overflow".to_string())
    );
}

#[tokio::test]
async fn rejects_a_zero_limit() {
    assert_eq!(
        double_all(vec![1], 0).await,
        Err("limit must be positive".to_string())
    );
}
```

**Limits:** Results are collected in completion order, not input order; tag each result with its key when order matters. `abort_all` stops waiting and requests cancellation, but an operation that already performed a side effect cannot be rolled back by dropping its future. [Yosh Wuyts on async cancellation](https://blog.yoshuawuyts.com/async-cancellation-1/) distinguishes those meanings. Add an operation timeout or a cooperative stop signal when work must stop; never use an unbounded `Vec` of tasks as an implicit queue. For blocking or CPU-heavy closures, use `tokio::task::spawn_blocking` with the caveats in [data-concurrency-async.md](data-concurrency-async.md).

## Choosing the next guide

- Domain parsing, newtypes and error enums: [ownership-errors.md](ownership-errors.md).
- Channels, threads, atomics and Tokio timeout semantics: [data-concurrency-async.md](data-concurrency-async.md).
- Cargo layout, modules, features and testing: [cargo-modules-testing.md](cargo-modules-testing.md).
- Slow jobs, benchmark validity and production trade-offs: [practitioner-cases.md](practitioner-cases.md).
- Full inventory library and CLI with integration tests: [examples.md](examples.md).
