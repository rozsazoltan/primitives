#!/bin/sh
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
SKILL_DIR=$(dirname -- "$SCRIPT_DIR")

if [ -n "${CARGO_HOME:-}" ]; then
    CARGO_HOME=$CARGO_HOME
else
    CARGO_HOME=${HOME:?HOME must be set when CARGO_HOME is unset}/.cargo
fi
export CARGO_HOME

if [ ! -d "$CARGO_HOME/registry" ]; then
    printf 'error: CARGO_HOME=%s has no registry cache.\n' "$CARGO_HOME" >&2
    printf 'Set CARGO_HOME to an existing cache containing proptest 1.12.0 and its locked dependencies; this verifier never downloads or installs crates.\n' >&2
    exit 1
fi

if ! find "$CARGO_HOME/registry" \( -name 'proptest-1.12.0.crate' -o -name 'proptest-1.12.0' \) -print -quit | grep -q .; then
    printf 'error: proptest 1.12.0 is not cached under CARGO_HOME=%s/registry.\n' "$CARGO_HOME" >&2
    printf 'Populate the cache during development; this verifier never downloads or installs crates.\n' >&2
    exit 1
fi

WORK=$(mktemp -d "${TMPDIR:-/tmp}/rust-testing-skill-verify.XXXXXX")
cleanup() {
    rm -rf -- "$WORK"
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

printf 'Scratch: %s\n' "$WORK"
printf 'CARGO_HOME: %s (existing cache; offline, no installs)\n' "$CARGO_HOME"

cp -R "$SKILL_DIR/examples" "$WORK/examples"
CARGO_TARGET_DIR="$WORK/target"
export CARGO_TARGET_DIR
cd "$WORK/examples/rust-testing-demo"

if rustfmt --version >/dev/null 2>&1; then
    cargo fmt --check
else
    printf '%s\n' 'SKIP: rustfmt is unavailable; cargo fmt not run.'
fi

if cargo clippy --version >/dev/null 2>&1; then
    cargo clippy --offline --locked --all-targets --all-features -- -D warnings
else
    printf '%s\n' 'SKIP: cargo clippy is unavailable; Clippy not run.'
fi

cargo test --offline --locked
printf '%s\n' 'Verified offline: unit, integration, doc and property tests passed.'
