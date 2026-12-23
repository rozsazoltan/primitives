# Bounded async examples

Tokio package containing:

- [`src/inventory_deadline.rs`](src/inventory_deadline.rs): optional deadline wrapper around the std-only inventory loader.
- [`src/bounded_tasks.rs`](src/bounded_tasks.rs): bounded `JoinSet` fan-out from [development patterns](../../references/development-patterns.md), including its tests.
- [`tests/tokio_examples.rs`](tests/tokio_examples.rs): runtime checks for blocking offload and the inventory deadline wrapper.

```sh
cargo test --offline --locked
```

A timeout stops waiting; it does not stop a `spawn_blocking` closure that has started. Keep blocking work bounded or add cooperative cancellation when work must stop. The locked Tokio dependency must already be cached for offline use.
