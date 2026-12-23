# Rust development pattern examples

Each file is a standalone, std-only Rust source file containing code and tests from [development patterns](../../references/development-patterns.md). The bounded Tokio pattern lives in [../bounded-async/src/bounded_tasks.rs](../bounded-async/src/bounded_tasks.rs).

Compile and run one file with:

```sh
rustc --edition=2024 --test state_machine.rs -o /tmp/state_machine-test
/tmp/state_machine-test
```

The verification script compiles all five std files without writing into the skill directory.
