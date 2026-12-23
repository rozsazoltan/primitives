# Transfer a decision between stacks

Use this when someone proposes “the Rust version of our Laravel service” or wants one design rule across the backend, UI and tools. Start with an observable guarantee. Pick mechanisms only after identifying the failure that each layer can prevent.

## What survives a port?

| Question | Shared rule | Local mechanisms | Where the analogy breaks |
| --- | --- | --- | --- |
| Is the input valid? | Parse untrusted data once at each trust boundary. | PHP Form Request; Rust typed input and validation; JS runtime parser narrowed by TypeScript; Vue field feedback. | TS types disappear at runtime. Rust deserialization alone cannot prove membership. A valid UI submission can still be unauthorized. |
| Who owns a value? | Keep one authoritative writer for each invariant. | SQL conditional claim; Rust owner or mutex for local state; Vue computed view of a store; readonly TS view. | A process lock cannot coordinate replicas. A computed value or `readonly` type cannot protect a database row. |
| What does cancellation mean? | Define who may still publish a result and what may still execute. | Vue watcher cleanup and request generations; JS `AbortSignal`; Rust cooperative cancellation; persisted worker checkpoints. | A client abort does not undo a commit. Dropping a Tokio task handle does not stop the task. |
| Why is a report slow? | Compare equal outputs and find the dominant cost. | SQL grouping and indexes; bounded PHP aggregation; Rust release profiling; Vue shallow immutable snapshots. | A faster parser cannot remove a scan. Faster rendering cannot pay down network transfer. |
| How do we keep it true? | Put a check at the boundary that can observe the failure. | Pest feature and architecture checks, Cargo integration tests, Vitest consumer cases, production-engine races. | A structural rule cannot prove the transaction wins once. A queue fake cannot prove external delivery. |

These are applications of [Otwell's Laravel Rust rationale](https://laravel.com/blog/introducing-laravel-for-rust), [You's Vue 3.5 changes](https://blog.vuejs.org/posts/vue-3-5), [Bos on atomicity](https://mara.nl/atomics/atomics.html), [Wuyts on cancellation](https://blog.yoshuawuyts.com/async-cancellation-1/) and [Schulz on runtime assertions](https://mariusschulz.com/blog/assertion-functions-in-typescript). The synthesis is project guidance, not a claim that those authors prescribe a common architecture.

## Worked migration: Laravel PHP to Laravel Rust

Taylor Otwell describes a full-stack philosophy expressed in idiomatic Rust. Keep routing, validation and application actions recognizable. Do not equate method names, process lifetimes, connection sharing or job formats. Laravel Rust is beta; record the exact crate and driver versions in the ADR.

**Decision:** keep one booking writer. First port a read-only availability query against a fixed snapshot. Compare the [PHP builder](https://laravel.com/php/docs/queries) and [Rust builder](https://laravel.com/rust/docs/queries) on identical SQL semantics, not object structure.

1. Define a response with opaque string IDs, canonical UTC instants and stable `(starts_at, id)` ordering. Restrict results by tenant and location. Use the same frozen clock and cursor on both paths. A missing row and a forbidden row must reveal the same information.
2. Compare empty results, duplicate start times, tenant collisions, expired slots and an ID above `Number.MAX_SAFE_INTEGER`. Feed **both** responses into the same JS runtime parser and Vue selection test. Reject a lossy numeric conversion even if the screen looks right.
3. If migrating writes, keep the same affected-row contract. In one transaction claim an available slot and persist an outbox event. Map an unavailable slot to `409`, not a generic database failure. Share the event schema, stable key, version and retry contract, not serialized framework jobs.
4. Exercise each writer separately against fresh equivalent fixtures on the same database engine. Race two clients, interrupt before commit and after commit, and replay the event. Expect one owner, one durable event and one provider effect when the provider supports deduplication. Never shadow live side effects.
5. Compare latency, CPU, peak memory, pool waits, lock contention and operating cost under equal load. Route reads back to PHP if results drift. Before switching writes, drain the previous writer, verify backward-compatible schema and deduplication state, then transfer ownership once. Rehearse rollback without replaying successful payments.

**Reject the port** if the bottleneck is a missing composite index or oversized result. A new runtime adds deployment and support costs. [Brent Roose's first replay](https://stitcher.io/blog/processing-11-million-rows) and [follow-up](https://stitcher.io/blog/11-million-rows-in-seconds) show how changing paging, commits, aggregation and decoding changes the workload. [Andrew Gallant's benchmark design](https://burntsushi.net/ripgrep/) gives the comparison rule: hold semantics constant. A Rust scan returning counts is not a fair comparison with PHP rendering every record.

## Worked decision: stale data versus durable work

The [Vue watch handle](https://vuejs.org/api/reactivity-core.html#watch) and [Wuyts on cancellation](https://blog.yoshuawuyts.com/async-cancellation-1/) ask when observation should stop. A search screen can discard stale responses. A booking command must still be reconciled if the user leaves. Apply **latest result wins** only to the replaceable read. For the write, use a stable command key, verify the prior result after an ambiguous timeout and preserve the original event ID on retries.

## Worked decision: who owns an optional dependency?

For a reusable component, use [Anthony Fu's dependency categories](https://antfu.me/posts/categorize-deps) to separate build tools from runtime needs. If the component shares the consumer's Vue runtime, declare the tested host range in [npm `peerDependencies`](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#peerdependencies) and keep Vue external to the bundle. Transfer the question to Cargo by asking which optional integrations belong behind features. Do not translate peer dependencies into features mechanically: [Cargo can unify features across consumers](https://doc.rust-lang.org/cargo/reference/features.html#feature-unification). Verify the actual packaged JS consumer and the supported Cargo feature combinations separately.

## ADR output

Write the invariant, source observation, local choice, rejected alternative, counterexample, shared test and rollback trigger. If the stacks disagree, record the observable difference and its owner. Prefer deployment evidence over a named author's preference.
