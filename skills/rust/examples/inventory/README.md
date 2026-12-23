# Inventory library and CLI

Std-only Cargo package from [the worked example](../../references/examples.md). It uses edition 2024 and has no external dependencies.

```sh
cargo test --offline --locked
cargo run --offline --locked -- stock.csv
```

Expected CLI output: `shipped 2; remaining 3; total 6`. An invalid stock line returns an explicit error and exit code 1. The optional Tokio deadline wrapper lives in [../bounded-async](../bounded-async/) so this crate stays dependency-free.
