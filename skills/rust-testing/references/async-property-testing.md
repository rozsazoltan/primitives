# Async and property tests

Scope: Tokio async tests, paused time, deadlines, bounded concurrency and proptest properties. Sources were verified on 2026-12-23; Tokio 1.55.0 and proptest 1.12.0 were the current stable releases. The compiled example in [examples/rust-testing-demo](../examples/README.md) uses proptest; it does not depend on Tokio. Every Tokio and proptest snippet in this guide is illustrative and is not compiled or executed by the verifier. See [sources](sources.md) for URLs and versions.

## Tokio test runtime

Use `#[tokio::test]` from the `tokio` dev-dependency. The macro requires the `macros` and `rt` features. It builds a separate runtime per test; the default is a single-threaded `current_thread` runtime.

| Need | Setup | Required feature |
| --- | --- | --- |
| Ordinary async test | `#[tokio::test]` | `macros`, `rt` |
| Multi-threaded runtime | `#[tokio::test(flavor = "multi_thread", worker_threads = 2)]` | `macros`, `rt-multi-thread` |
| Paused time | `#[tokio::test(start_paused = true)]` | `macros`, `rt`, `time`, `test-util` |
| Semaphore or channels | `tokio::sync::Semaphore` | `sync` |
| Task sets | `tokio::task::JoinSet` | `rt` |
| Timeouts | `tokio::time::timeout` | `time` |
| Blocking work | `tokio::task::spawn_blocking` | `rt` |

Illustrative test dependency; not compiled by the verifier:

```toml
[dev-dependencies]
tokio = { version = "=1.55.0", features = ["macros", "rt", "sync", "time", "test-util"] }
```

- Set `worker_threads` explicitly when a multi-threaded test needs a small, fixed bound. The default is the number of CPUs.
- Keep tests independent. Each test gets its own runtime, but tests in one binary still run in parallel threads and share process environment and cwd. Inject configuration and paths instead of mutating globals.
- Mock I/O behind `AsyncRead`/`AsyncWrite` or narrow application traits. Avoid real sockets, databases and wall-clock sleeps in unit tests.

## Control time and deadlines

- `#[tokio::test(start_paused = true)]` starts the runtime with Tokio time paused. `tokio::time::pause()` can pause a current-thread runtime later; it panics on other runtime flavors or if time is already frozen.
- Paused time affects Tokio's `time::Instant` and timers only. `std::time::Instant` and `SystemTime` continue to use real time, so do not assert elapsed wall time with std clocks.
- When time is paused and the runtime has no other work, Tokio auto-advances to the next pending timer. A `sleep` or timer-backed future can therefore complete immediately in wall-clock time and still advance logical time.
- Use `tokio::time::advance(duration).await` when a test must step logical time explicitly.
- Wrap fallible or external operations in `tokio::time::timeout(duration, future).await`. Under paused time this checks logical deadlines, not a hung CPU-bound loop: a future that never yields or a spinning loop still needs an external wall-clock guard and bounded iteration counts.
- Keep retry/backoff tests deterministic by using paused time and a fixed attempt limit. Assert both the deadline and the number of attempts.

Illustrative paused-time test; not compiled by the verifier:

```rust
use std::time::Duration;
use tokio::time::timeout;

#[tokio::test(start_paused = true)]
async fn deadline_is_enforced() {
    let outcome = timeout(Duration::from_secs(5), async {
        tokio::time::sleep(Duration::from_secs(2)).await;
        "done"
    })
    .await;

    assert_eq!(outcome, Ok("done"));
}
```

## Bound concurrency and blocking work

- Never spawn an unbounded number of tasks from input-controlled data. Acquire a permit from an `Arc<Semaphore>` before spawning or before doing the bounded unit of work, and hold the permit until the work finishes.
- Collect task results with `JoinSet` (or explicit awaits) and propagate join errors. A dropped `JoinHandle` detaches work; do not leave detached tasks running past the test.
- Set a per-operation timeout and a total iteration/task bound. Cancellation and timeouts do not justify unbounded queues.
- Move unavoidable blocking library calls to `tokio::task::spawn_blocking` or a dedicated blocking pool. Do not call blocking filesystem, sleep or CPU-heavy loops on the async executor.
- For CLI or integration tests that run real processes, cap input size, arguments, output capture and runtime; never launch unbounded retries or children.

Illustrative bounded fan-out; not compiled by the verifier:

```rust
use std::sync::Arc;
use tokio::sync::Semaphore;
use tokio::task::JoinSet;

async fn fan_out(items: Vec<u32>, limit: usize) -> Vec<u32> {
    assert!(limit > 0);
    let semaphore = Arc::new(Semaphore::new(limit));
    let mut tasks = JoinSet::new();

    for item in items.into_iter().take(1_000) {
        let permit = Arc::clone(&semaphore)
            .acquire_owned()
            .await
            .expect("semaphore is open");
        tasks.spawn(async move {
            let _permit = permit;
            // Replace with bounded work, ideally wrapped in tokio::time::timeout.
            item.saturating_add(1)
        });
    }

    let mut results = Vec::new();
    while let Some(result) = tasks.join_next().await {
        results.push(result.expect("task panicked"));
    }
    results
}
```

## Property tests with proptest

Add `proptest` as a dev-dependency. The example pins `=1.12.0`; see [examples/rust-testing-demo/Cargo.toml](../examples/rust-testing-demo/Cargo.toml). Import `proptest::prelude::*`, which also re-exports the crate as `prop`.

- Use properties for invariants that must hold for many inputs: parser roundtrips, normalize idempotence, output shape constraints, comparison with a simpler reference implementation and monotonicity.
- `proptest!` generates cases, runs the test body and shrinks a failing input. Use `prop_assert!`, `prop_assert_eq!` and `prop_assert_ne!` for clear failures; `prop_assume!` rejects uninteresting inputs.
- Keep strategies bounded and honest. Prefer `0..N` ranges, `prop::collection::vec(strategy, 0..N)`, `any::<T>()`, `prop_oneof!`, `Just` and small `prop_map` smart constructors. Avoid filters that reject most inputs; check `prop_assume!` rejection counts with `max_local_rejects` and `max_global_rejects`.
- The default is 256 successful cases. Set a smaller or larger count explicitly with `#![proptest_config(ProptestConfig::with_cases(N))]` inside `proptest!` or with `PROPTEST_CASES`. Choose cases by runtime and risk, not to hide failures.
- On failure, proptest persists the seed in `proptest-regressions/` (default `FileFailurePersistence`). Later runs replay those cases before generating new ones. Commit regression files and convert important failures into deterministic regression tests.
- Shrinking works best with simple generators. Avoid opaque `prop_map` transforms that erase structure needed to simplify a failure. Read the minimized case, not just pass/fail.
- Proptest's default features include `fork` and `timeout`. `Config::timeout` is in milliseconds; a non-zero timeout implies `fork`, and `fork` defaults to false. Forking runs cases in a subprocess, requires a deterministic strategy and test case, and is slower. Use it for hang-prone pure functions, not as a replacement for external CI timeouts.
- Keep property test bodies pure and synchronous. Test async orchestration separately with paused time and explicit task limits; do not mix runtime scheduling into a shrinking property.

Illustrative property test; not compiled by the verifier:

```rust
use proptest::prelude::*;

proptest! {
    #![proptest_config(ProptestConfig::with_cases(64))]

    #[test]
    fn normalize_is_tidy_and_idempotent(input in prop::collection::vec(any::<char>(), 0..64)) {
        let text: String = input.into_iter().collect();
        let normalized = normalize(&text);

        prop_assert_eq!(normalize(&normalized), normalized.clone());
        prop_assert!(!normalized.contains("  "));
        prop_assert!(!normalized.chars().any(|c| c.is_ascii_uppercase()));
    }
}
```

Property-test checklist:

1. Does each property express a behavior or invariant, not just "does not panic"?
2. Are input sizes, collection lengths, loop counts and rejection limits bounded?
3. Does a failing input shrink to a readable minimal case?
4. Is the failure persisted as a committed regression file and summarized in a deterministic test?
5. Can the property body run synchronously without network, filesystem leaks or wall-clock sleep?
