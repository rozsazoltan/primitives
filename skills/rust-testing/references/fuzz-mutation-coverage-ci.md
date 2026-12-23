# Fuzz, mutation, coverage and CI

Scope: proportionate use of fuzzing, mutation testing and coverage in Rust, with resource and safety limits. Verified on 2026-12-23 against cargo-fuzz 0.13.2, libfuzzer-sys 0.4.13, cargo-mutants 27.1.0, rustc 1.100.1 and the official documentation listed in [sources](sources.md). This skill's verifier does not install these tools, does not compile fuzz targets and does not run mutation testing. Every snippet below is illustrative and is not compiled or executed by the verifier.

## Pick the tool by question

| Question | Tool | Prerequisite |
| --- | --- | --- |
| Which public behavior is untested or has a weak assertion? | Unit, integration, doc or property tests | None beyond Cargo |
| Can untrusted byte input panic, abort or trigger undefined behavior? | `cargo fuzz` with libFuzzer | Nightly toolchain, LLVM sanitizer support, C++11 compiler, Unix-like host |
| Are tests strong enough to catch bugs inserted into changed code? | `cargo mutants` | Reliable, hermetic, non-flaky test suite |
| Which code paths ran, and where are the gaps? | LLVM source-based coverage via `-C instrument-coverage` | Compatible LLVM tools (`llvm-tools-preview`) |

Start with tests and properties. Fuzzing, mutation testing and coverage are supplemental evidence, not proof that behavior is correct. Do not run unbounded fuzzing, mutation loops or wall-clock waits in verification or routine CI.

## Fuzzing with cargo-fuzz

- Current cargo-fuzz prerequisites (0.13.x README): a nightly compiler, LLVM sanitizer support, x86-64 or AArch64 Unix-like host and a C++11 compiler. The README excludes Windows; older Rust Fuzz Book pages mention Windows, so check the README for the tool version you use.
- Install cargo-fuzz only as an explicit developer/CI tool decision, following its README (`cargo install cargo-fuzz`). Never install it from a read-only verifier or assume a missing binary grants install permission.
- `cargo fuzz init` creates the fuzz crate and initial target; `cargo fuzz add <target>` adds another; `cargo fuzz run <target>` runs it. For workspaces, either add the `fuzz` directory to workspace members or use `cargo fuzz init --fuzzing-workspace=true`, as the README notes.
- Fuzz one narrow, bounded parser entry point. Reject or ignore irrelevant inputs early; never call network, databases, external services or real files from a fuzz target. Cap input length, recursion, allocations and loops inside the target and with libFuzzer options.
- `fuzz_target!` should accept bytes and let validation return `Err` or `Corpus::Reject` instead of panicking. Do not `unwrap()` arbitrary input. A panic, abort, sanitizer finding or timeout is a fuzz failure to investigate, not a reason to add catch-all suppression.

Illustrative fuzz target; not compiled or executed by this package:

```rust
#![no_main]
use libfuzzer_sys::fuzz_target;

fuzz_target!(|data: &[u8]| {
    // Illustrative only. Use a bounded parser entry point with no I/O.
    let _ = my_crate::parse_bounded(data);
});
```

- Default corpus and crash output live under `fuzz/corpus/<target>` and `fuzz/artifacts/<target>`. Keep generated corpora and crash artifacts out of the package; use scratch or a CI artifact path with a retention limit. Check in only small, purpose-built seeds approved by the project.
- Bound every run. The Rust Fuzz Book CI example runs `cargo fuzz run <target> -- -max_total_time=300`. LibFuzzer options are passed after `--`; cap input and resources, for example `-- -max_total_time=300 -max_len=4096 -timeout=5 -rss_limit_mb=1024`. With `-max_total_time` omitted or zero, libFuzzer defaults to running indefinitely.
- Run fuzzing only in an isolated disposable container, VM or CI job: no production credentials, no sensitive mounts or network, non-root if practical, pinned toolchain and image, CPU/memory/disk limits and a job timeout. Pre-seed no real secrets; crash inputs and logs can preserve input bytes.
- Document the target and seed corpus as code. Keep a smoke run bounded and scheduled or manual for deeper runs; never place an unbounded fuzz loop in `cargo test` or a pre-commit hook.

## Mutation testing with cargo-mutants

- Prerequisites from the cargo-mutants guide: the tree must build for the host and already have reliable, non-flaky tests runnable with `cargo test` or `cargo nextest`. Flaky or side-effecting tests make mutation results meaningless or unsafe.
- By default cargo-mutants copies the source tree, runs baseline tests, generates mutants and runs tests against each mutant. It creates `mutants.out` in the source tree; direct it to scratch with `--output DIR`, `CARGO_MUTANTS_OUTPUT` or the config file's `output` key.
- `--in-place` modifies the original source tree and may leave a mutation behind if interrupted. Use it only in a disposable checkout, review diffs, and search for the marker `/* ~ changed by cargo-mutants ~ */` if a run was interrupted. Do not use it on a worktree with unrelated changes.
- Mutation testing introduces simulated bugs. Tests with external side effects (writes, network, databases, cloud calls) can cause unintended consequences under mutation; make tests hermetic and sandboxed first. Never point mutated tests at production systems.

Useful commands and filters:

| Goal | Option |
| --- | --- |
| List mutants without running | `cargo mutants --list`, `--list --diff`, `--list --json` |
| Limit to changed code or files | `--in-diff DIFF_FILE`, `-f GLOB` / `--file GLOB`, `-e GLOB` / `--exclude GLOB` |
| Filter mutant names | `--re REGEX`, `--exclude-re REGEX` |
| Select packages or tests | `--package PKG`, `--workspace`, `--test-tool=nextest` |
| Bound runtime and parallelism | `--timeout SECONDS`, `--timeout-multiplier N`, `--jobs N` |
| Split CI work | `--shard K/N`; use identical arguments and cargo-mutants versions across shards |

- Start with `--list` and a narrow file/diff selection. Run jobs conservatively (`-j2` or `-j3`) unless the suite is known hermetic under parallel copies. Give timeouts enough margin for slower parallel tests and watch disk use from copied trees.
- Baseline failures are reported before mutations; fix a failing or hanging baseline first. Avoid `--baseline=skip` unless the suite was already verified in the same environment.
- Config belongs in a reviewed `.cargo/mutants.toml` (default path; `--config FILE` overrides, `--no-config` disables). Schema fields include `exclude_globs`, `examine_globs`, `exclude_re`, `examine_re`, `timeout_multiplier`, `minimum_test_timeout`, `features`, `all_features`, `no_default_features`, `additional_cargo_args`, `output` and `test_tool`; check the current schema at `https://json.schemastore.org/cargo-mutants-config.json`.
- Outcomes are `caught` (test failed with mutation), `missed` (no test failed), `unviable` (mutation did not compile) and timeout. A missed mutant may mean a missing test or an equivalent/uninteresting mutation; an unviable mutant is inconclusive. Exit code 0 means all viable tested mutants were caught; 2 means missed mutants; 3 means timeouts; 4 means the baseline failed.
- `--test-tool=nextest` does not run doctests, so behavior covered only by doctests appears as missed. Prefer the default `cargo test` when doctests are part of the contract.
- Scope mutation testing to changed code in pull requests or selected critical modules on a schedule. Do not chase a 100% score; use missed mutants to improve assertions or document why code is skipped.

Illustrative config; not compiled or executed by the verifier:

```toml
exclude_globs = ["src/main.rs"]
examine_globs = ["src/parser/*.rs"]
timeout_multiplier = 3.0
minimum_test_timeout = 30
```

## Coverage with rustc and LLVM

- Enable instrumentation with `-C instrument-coverage` through `RUSTFLAGS`; the official rustc book example runs `RUSTFLAGS="-C instrument-coverage" cargo test --tests`. Instrumented builds record coverage counters and affect timing, so do not benchmark them.
- The default profile filename pattern is `default_%m_%p.profraw`. Set `LLVM_PROFILE_FILE` to a scratch path (patterns include `%m`, `%p`, `%h` and `%t`) so profiles do not clutter the source tree and separate test processes do not overwrite each other.
- Install compatible LLVM tools with the `llvm-tools-preview` rustup component (the recommended path, though its interface has no usual stability guarantee). The coverage mapping requires LLVM 12 or newer, and processing may require the exact LLVM version used by rustc; compare `llvm-cov --version` with `rustc --verbose --version`.
- Merge raw profiles with `llvm-profdata merge -sparse ... -o ...`, then generate reports with `llvm-cov report` or `llvm-cov show` using the test binaries and the merged profile. The rustc book shows how to extract test binary paths from `cargo test --no-run --message-format=json`.
- `cargo test --tests` excludes doctests. Covering doctests requires dropping `--tests` and adding `-C instrument-coverage -Z unstable-options --persist-doctests` in `RUSTDOCFLAGS`, which uses unstable options and therefore nightly Rust as documented.
- Coverage shows which counters ran, not whether assertions were correct. Use it to find unexecuted error paths, then add a behavioral test or property. Keep raw profiles and reports in scratch or retained CI artifacts with limits; clean them up.

Illustrative bounded coverage flow; not compiled or executed by the verifier:

```sh
scratch=$(mktemp -d "${TMPDIR:-/tmp}/coverage.XXXXXX")
trap 'rm -rf -- "$scratch"' EXIT
LLVM_PROFILE_FILE="$scratch/coverage-%m-%p.profraw" \
    RUSTFLAGS="-C instrument-coverage" cargo test --tests --offline --locked
llvm-profdata merge -sparse "$scratch"/coverage-*.profraw -o "$scratch/coverage.profdata"
# Then run llvm-cov report/show with the test binaries and "$scratch/coverage.profdata".
```

## CI and verification limits

| Job | Frequency | Bounds and prerequisites |
| --- | --- | --- |
| Format, Clippy, unit/integration/doc/property tests | Every change | Cached `CARGO_HOME`, pinned lockfile, `--offline --locked`, bounded property cases |
| Mutation testing on changed code or selected modules | Pull request label or scheduled | Hermetic baseline suite, `--in-diff` or file filter, `--timeout`, conservative `--jobs`, output in scratch |
| Fuzz smoke test | Scheduled or manual | Isolated disposable runner, nightly and LLVM sanitizer, `-max_total_time`, `-max_len`, memory/CPU caps, no secrets |
| Coverage report | Scheduled or focused investigation | `llvm-tools-preview`, isolated profile output, bounded artifact retention, interpreted as gap-finding only |

- Pass only secrets required for the specific test step, use synthetic values in fixtures, and never expose credentials to fuzz or mutation processes. Redact logs and crash inputs before sharing.
- Always cap CI wall time, artifact size and parallelism. A passing bounded smoke run does not prove absence of crashes or defects.
- This package's [verify script](../scripts/verify.sh) runs only the compiled example's format, Clippy and Cargo tests offline with an existing cache; it does not install tools, compile fuzz targets, run mutation testing or generate coverage.

## Supplemental practitioner and security pointers

The Trail of Bits Testing Handbook is a supplemental practitioner and security reference, not an API contract. Its Rust cargo-fuzz chapter covers harness design, fuzzer options and real-world examples; its Rust security overview lists language-specific risk areas. Check tool versions and current behavior against official documentation first. See [sources](sources.md) for these pointers.
