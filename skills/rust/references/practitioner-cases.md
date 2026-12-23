# Rust decisions from production work

Use the linked writing to understand a mechanism. The exercises below are local applications, not claims that an author reviewed this code. Check compiler behavior against the project's toolchain and task semantics against its runtime version. For short compiler-checked recipes (state transitions, borrow splitting, fallible aggregation, injected clocks, snapshots and bounded async work), use [development-patterns.md](development-patterns.md).

## A replay gets slower as the table grows

Start with [Nicholas Nethercote and contributors on profiling](https://nnethercote.github.io/perf-book/profiling.html) and [Andrew Gallant on benchmarking ripgrep](https://burntsushi.net/ripgrep/). The first helps locate expensive work. The second shows why comparisons change when tools do different work, including file selection, Unicode handling, line counting and output.

Suppose a PHP report takes minutes to rebuild and a Rust prototype appears much faster. Before moving a service, compare three paths against one sealed input:

1. A grouped SQL query over the required columns, if the projection is relational.
2. The current reader with indexed keyset pages, a fixed high-water mark, bounded batches and one transaction per batch.
3. A release-build Rust reader using the same ordered pages, durability, malformed-row policy and output. Do not compare a memory-only parser against a database-backed replay.

Record input bytes, rows read and emitted, peak resident memory, CPU time, elapsed time, commit count and output differences. Run cold and warm trials separately. Keep the output sink identical. If the last page costs much more than the first, inspect the query plan before optimizing allocations. If decoding dominates CPU, isolate decoding with captured non-sensitive fixtures. Reintroduce storage and verify the end-to-end gain before changing the deployment.

**A small experiment.** Assume the database already grouped visits by UTC day within each page. Merge counts for the same day without retaining individual events. This is safe for additive counts, not for order-sensitive transitions. In a standalone `replay.rs`:

```rust
use std::collections::BTreeMap;

fn totals(rows: &[(u32, u64)]) -> Option<BTreeMap<u32, u64>> {
    let mut counts = BTreeMap::new();
    for &(day, visits) in rows {
        let total = counts.entry(day).or_insert(0_u64);
        *total = total.checked_add(visits)?;
    }
    Some(counts)
}

#[test]
fn merges_repeated_days_without_wrapping() {
    let rows = [(1, 3), (2, 1), (1, 4)];
    assert_eq!(totals(&rows), Some(BTreeMap::from([(1, 7), (2, 1)])));
    assert_eq!(totals(&[(1, u64::MAX), (1, 1)]), None);
}
```

Run `rustc --edition=2024 --test replay.rs -o replay-test` and `./replay-test`. The map costs memory proportional to distinct days; replacing `day` with an unbounded identifier changes the budget. This test proves arithmetic, not throughput or exactly-once processing. Persist each batch and checkpoint together, or a retry will double-count it. For the inventory CLI, measure parsing and stock updates separately before replacing its map.

## A progress dashboard occasionally reports impossible averages

[Mara Bos, Atomics](https://mara.nl/atomics/atomics.html) distinguishes an independent counter from a coherent snapshot. Two workers updating progress with a load followed by a store can lose an increment. `fetch_add` makes that single update atomic. `Relaxed` is appropriate for a stand-alone approximate progress metric that publishes no other state. It does not publish a completed result buffer.

For `completed`, `elapsed` and `max_latency`, a reader can interleave with a writer between any two loads. Stronger ordering on each field still does not make the three one transaction. If a consistent snapshot matters, update one struct under a short mutex or have one owner aggregate messages. Copy the snapshot before formatting it. Test the invariant under an intentionally paused writer, including the zero-completion case.

## A timeout returns, but the importer keeps writing

[Yosh Wuyts, Async Cancellation I](https://blog.yoshuawuyts.com/async-cancellation-1/) separates dropping a future from propagating cancellation into spawned work. Ask **who owns the operation after the caller times out?**

| What the caller drops | What may still happen | Decision |
| --- | --- | --- |
| An unspawned future | Previously issued I/O or remote effects can finish | Make partial progress recoverable; retry with a stable key |
| A Tokio `JoinHandle` | The task detaches | Keep the handle, signal cancellation and observe completion if shutdown matters |
| A handle to started `spawn_blocking` work | The blocking closure can keep running even after abort | Check a stop signal between bounded chunks and cap simultaneous jobs |

Use a barrier to hold the worker after the first chunk. Trigger cancellation, release it and verify that no **new** chunk starts after cancellation is observed. Verify the last durable checkpoint independently. See the [Tokio contracts](sources.md) and [async worked example](examples.md).

## A borrow of one field blocks an unrelated update

[Niko Matsakis, The borrow checker within](https://smallcultfollowing.com/babysteps/blog/2024/06/02/the-borrow-checker-within/) explains why the compiler needs to know which loans remain live. Parts of the article explore future language designs. Do not assume proposal syntax is available.

If a lookup returns a reference into `self.catalog` and `self.record_hit()` requires `&mut self`, ask whether the latter needs the whole object. Split the helper to take `&mut self.hits` and pass the borrowed catalog entry separately. If both operations touch the same collection, first extract an owned key or finish the read before mutating. Compile the minimal example with the project's minimum supported Rust version. Avoid cloning an entire catalog to silence one borrow error.

## A hand-written expression parser keeps gaining special cases

[Alex Kladov's Pratt parser](https://matklad.github.io/2020/04/13/simple-but-powerful-pratt-parsing.html) builds precedence and associativity incrementally. Write the expected trees for `a + b * c`, `a - b - c` and `a = b = c` before choosing binding powers. A wrong tree can still evaluate correctly on an unlucky fixture. Assert tree shape, missing operands and complete input consumption. A fixed `key=value` format needs a delimiter check, not an expression parser.
