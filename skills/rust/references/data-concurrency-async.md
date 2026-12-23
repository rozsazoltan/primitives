# Rust collections, concurrency and async

Use this guide for data processing, shared state, threads and async Tokio code.

## Collections and iterators

- Use `Vec<T>` for ordered sequences, `HashMap<K, V>` / `BTreeMap<K, V>` for keyed data (use `BTreeMap` when ordering matters; `HashSet` for membership).
- Iterators are lazy until consumed. Chain adapters (`map`, `filter`, `take`) and consume with `collect`, `sum`, `fold` or loops.
- Prefer `iter()` (yields `&T`), `iter_mut()` (yields `&mut T`), `into_iter()` (yields owned `T`). Know which mode each method expects.
- Use `collect::<Result<Vec<_>, _>>()` to stop on the first error.
- Use `windows(n)` for overlapping slices and `chunks(n)` for non-overlapping batches. Use `drain(range)` when removing and owning elements from a Vec.
- Avoid indexing in loops when iterators express intent and avoid bounds-check panics on untrusted indices; use `.get()` when absence is possible.
- Entry API avoids double lookups: `*stock.entry(sku).or_insert(0) += 1;`.

```rust
let totals: HashMap<&str, u32> = [("a", 2), ("b", 3)]
    .into_iter()
    .collect();

let doubled: Vec<u32> = totals.values().map(|value| value * 2).collect();
let sum: u32 = doubled.iter().sum();
```

## Smart pointers and interior mutability

Choose the least powerful tool that satisfies ownership and sharing:

| Tool | Use when | Avoid |
| --- | --- | --- |
| `Box<T>` | Recursive types, trait objects, moving a large value behind a pointer | Wrapping every struct for no reason |
| `Rc<T>` / `Arc<T>` | Shared ownership; `Arc` for threads/async, `Rc` for single thread | Cycles and `Rc<RefCell<_>>` graphs without design |
| `RefCell<T>` / `Cell<T>` | Interior mutability in truly single-threaded code | Shared mutable state without clear ownership |
| `Mutex<T>` / `RwLock<T>` | Cross-thread mutable access, short critical sections | Holding locks across I/O/await or lots of computation |
| `OnceLock<T>` / `OnceCell<T>` | One-time initialization or process-wide read-mostly config | Lazy global mutable caches without review |
| Channels (`std::sync::mpsc`, Tokio channels) | Message passing and ownership transfer | Shared lock-heavy structures that are really a queue |

- `RefCell` checks borrow rules at runtime and panics on violation; prefer restructurings that keep borrows static.
- `Mutex<T>` guards expose the protected value; `Arc<Mutex<T>>` is a tool for shared mutation, not a default architecture. Return a copied/serialized result instead of leaking the lock.
- `Send` means a type can move to another thread; `Sync` means `&T` can be shared. Spawned async tasks usually require `Send + 'static`, which means captured values are owned and thread-safe.

## Threads and channels

- Use `std::thread::scope` when threads need to borrow local data and the scope waits for them. For `'static` tasks use `thread::spawn`.
- Prefer bounded channels (`mpsc::sync_channel(capacity)`) for backpressure. Unbounded queues can hide producer/consumer imbalance.
- For large imports, bound **bytes per record before buffering**, not just queue length. `BufReader` alone allows an unterminated line to grow without limit. Read through `(&mut reader).take(limit + 1)` with a fixed byte budget including the delimiter; reject excess bytes before parsing. Bound total input, workers, distinct keys and retained errors separately. Test an oversized line without a newline and compare duplicate-key totals with a sequential run.
- Share immutable data with `Arc<T>`; avoid wrapping mutable data in locks until measurement proves contention.
- Join handles and propagate panics/errors; do not detach work whose failure must be observed.

```rust
use std::sync::mpsc;
use std::thread;

let (tx, rx) = mpsc::sync_channel::<u32>(16);
let worker = thread::spawn(move || {
    let total: u32 = rx.into_iter().sum();
    total
});

for value in 1..=10 {
    tx.send(value)?;
}
drop(tx);
let total = worker.join().expect("worker thread panicked");
```

## Tokio and async Rust

- Async functions return futures; they do nothing until polled by an executor such as Tokio. Use `#[tokio::main]` for an application entry point or `#[tokio::test]` in tests when the project uses Tokio.
- Never block an executor thread with `std::thread::sleep`, synchronous network/file/database clients or CPU-heavy loops. Use async equivalents; offload blocking work with `tokio::task::spawn_blocking`.
- `tokio::spawn` requires `Send + 'static`; clone an `Arc`/owned values into the task. Await or otherwise own the `JoinHandle` so failures are observed.
- Use `tokio::join!` for independent futures in one task; `try_join!` for fail-fast results; `futures::future::join_all` for dynamic collections when the `futures` crate is available. Limit concurrency with a semaphore for fan-out to many requests.
- Use `tokio::time::timeout` and cancellation-aware APIs. Cancelling a future at an `.await` can drop partial work; make operations idempotent or clean up on cancellation.
- A timeout on `spawn_blocking` stops waiting, but it does not stop a closure that has started. Keep blocking work bounded or add cooperative cancellation when the work must stop.
- Use async channels (`tokio::sync::mpsc`, `oneshot`, `broadcast`, `watch`) with capacity and explicit shutdown.
- Do not hold a `std::sync::MutexGuard` across `.await`. Use `tokio::sync::Mutex` only when the lock must span await points; prefer scoped locks and `parking_lot`/std locks for short synchronous sections.
- Avoid spawning from inside library code unless the library documents its runtime requirement; accept executors/tasks through APIs when possible.

```rust
use tokio::task;
use tokio::time::{Duration, timeout};

async fn load_total() -> Result<u32, String> {
    let result = timeout(
        Duration::from_secs(5),
        task::spawn_blocking(|| {
            // blocking or CPU-heavy work belongs here, not on the reactor
            (1..=1000).sum::<u32>()
        }),
    )
    .await
    .map_err(|_| "operation timed out".to_string())?
    .map_err(|error| format!("join error: {error}"))?;

    Ok(result)
}
```

## Review checklist

- [ ] Shared state has a single owner strategy: value, `Arc`, lock or channel — not all at once.
- [ ] No lock guard or `RefCell` borrow crosses `.await` or an unbounded callback.
- [ ] Async tasks are awaited/supervised, bounded and cancellable.
- [ ] Blocking/CPU work is offloaded from the executor.
- [ ] Collections use iterators and `entry`, chunks/drain where appropriate; no unnecessary clones.
