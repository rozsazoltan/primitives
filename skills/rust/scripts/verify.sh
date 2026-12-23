#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
SKILL_DIR=$(dirname -- "$SCRIPT_DIR")
WORK=$(mktemp -d "${TMPDIR:-/tmp}/rust-skill-verify.XXXXXX")
cleanup() {
    rm -rf -- "$WORK"
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

cp -R "$SKILL_DIR/examples" "$WORK/examples"
CARGO_TARGET_DIR="$WORK/target"
export CARGO_TARGET_DIR

printf '%s\n' 'Verifying inventory library and CLI (std-only)...'
(
    cd "$WORK/examples/inventory"
    cargo fmt --check
    cargo clippy --offline --locked --all-targets --all-features -- -D warnings
    cargo test --offline --locked
    cargo doc --offline --locked --no-deps
    output=$(cargo run --offline --locked --quiet -- stock.csv)
    expected='shipped 2; remaining 3; total 6'
    if [ "$output" != "$expected" ]; then
        printf 'inventory output mismatch: got [%s], expected [%s]\n' "$output" "$expected" >&2
        exit 1
    fi
)

printf '%s\n' 'Verifying bounded async examples (cached Tokio)...'
(
    cd "$WORK/examples/bounded-async"
    cargo fmt --check
    cargo clippy --offline --locked --all-targets --all-features -- -D warnings
    cargo test --offline --locked
)

printf '%s\n' 'Verifying MariaDB CSV fixture (cached csv; no database)...'
(
    cd "$WORK/examples/mariadb-import"
    cargo fmt --check
    cargo clippy --offline --locked --all-targets --all-features -- -D warnings
    cargo test --offline --locked
    cargo run --offline --locked --quiet < fixtures/input.csv > "$WORK/staged.tsv"
    cmp fixtures/staged.tsv "$WORK/staged.tsv"
)

printf '%s\n' 'Verifying standalone development patterns...'
for name in state_machine borrow_split fallible_aggregation injected_clock shared_snapshot; do
    file="$WORK/examples/patterns/$name.rs"
    rustfmt --edition 2024 --check "$file"
    rustc --edition=2024 --test "$file" -o "$WORK/pattern-$name"
    "$WORK/pattern-$name"
done

printf '%s\n' 'Verifying runnable Laravel Rust standalone example...'
file="$WORK/examples/laravel-rust/result-option.rs"
rustfmt --edition 2024 --check "$file"
rustc --edition=2024 -D warnings "$file" -o "$WORK/result-option"
"$WORK/result-option"

printf '%s\n' 'Verified offline. Pinned Laravel Rust files were not compiled; SQL fixtures were not executed.'
