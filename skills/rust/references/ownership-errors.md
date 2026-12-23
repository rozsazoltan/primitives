# Rust ownership, types and errors

Use this guide when the borrow checker, lifetimes, generics or error design is the problem. Baseline: Rust 1.100-era compiler, edition 2024 docs. Trust compiler error codes first (`rustc --explain E0384` etc.) and the Rust Reference.

## Ownership and borrowing rules

- Every value has one owner; moving transfers ownership. `Copy` types (integers, bools, `char`, shared references) copy instead.
- Shared references `&T` allow many readers; `&mut T` is exclusive. You cannot have an active `&mut` alongside any other reference to the same value.
- Borrows end at their last use under non-lexical lifetimes (NLL); an error usually means a reference is genuinely needed later or a mutation conflicts.
- `String` owns heap text; `&str` borrows text. Accept `&str` in function parameters and return owned `String` when the caller needs to keep the value beyond the input.
- [`Clone`](https://doc.rust-lang.org/std/clone/trait.Clone.html) is type-specific. Cloning a `String` copies its contents. `Arc::clone(&state)` shares the allocation, so both handles see mutations behind the same mutex. If a reader needs a snapshot, copy the necessary fields under the lock and release it before doing I/O.

```rust
fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}

fn main() {
    let owned = String::from("Ada");
    let message = greet(&owned); // borrow, owned remains usable
    println!("{message} {owned}");
}
```

## Lifetimes

- Lifetime annotations describe relationships between references; they never extend how long data lives.
- The compiler elides lifetimes in common signatures. Add explicit lifetimes only when it cannot infer how outputs relate to inputs.
- Returning a reference to local data is rejected for good reason: return owned data or require the caller to own the source.
- `'static` means the reference is valid for the entire program (string literals, leaked data, static items), not merely "lives long enough". Generic bounds such as `T: 'static` constrain what a type may contain; use them intentionally.
- Structs holding references need lifetime parameters; prefer owned fields at public API boundaries unless borrowing is measurably valuable.

```rust
fn longest<'a>(left: &'a str, right: &'a str) -> &'a str {
    if left.len() >= right.len() { left } else { right }
}
```

## Model the domain with types

- Use enums for alternatives and exhaustive `match` so new variants cause compile errors at every decision point.
- Wrap primitive IDs/units in newtypes (`struct UserId(u64); struct Millimeters(f64);`) to prevent mixing values.
- Use `Option<T>` for "may be absent"; never use sentinel values (`-1`, empty string, null) to encode absence.
- Keep structs focused; construct via `new`/`parse` when invariants exist.
- Use traits for shared behavior (`Display`, `From`, `Iterator`), generics for static polymorphism and `impl Trait` for simple return/argument abstraction. Avoid trait objects unless runtime choice is required.
- Derive `Debug` on public/error types; derive `Clone`, `PartialEq`, `Eq`, `Hash`, `Default` only when semantics justify them.

Compile `Sku` together with the `InventoryError` definition in the next section. Here SKU comparison ignores ASCII case and surrounding whitespace. Preserve the original value instead if the supplier treats case as significant.

```rust
#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub struct Sku(String);

impl Sku {
    pub fn parse(raw: &str) -> Result<Self, InventoryError> {
        let trimmed = raw.trim();
        if trimmed.is_empty() {
            return Err(InventoryError::InvalidSku);
        }
        Ok(Self(trimmed.to_ascii_uppercase()))
    }
}
```

## Error handling

- `Option<T>` = absence; `Result<T, E>` = success or recoverable failure. Use `?` to propagate with `From` conversions.
- Define a crate/domain error enum for callers that need to match variants. Implement `Display` and `std::error::Error` (with `source()` when wrapping).
- For prototypes, `Box<dyn std::error::Error>` is acceptable; for library/application boundaries prefer a typed error. If the project already uses `thiserror`/`anyhow`, follow it.
- Map low-level errors into domain errors at the boundary; do not expose file paths/network details blindly to end users.
- `expect("invariant: ...")` is acceptable only for programmer invariants where continuing is impossible; document why. Never unwrap parsing, I/O or request data.
- Panics unwind (normally) and can cross task boundaries; do not use them for expected validation failures. In async tasks, a panic is contained by the runtime but still loses the task result.

```rust
use std::fmt;

#[derive(Debug)]
pub enum InventoryError {
    InvalidSku,
    InsufficientStock,
    Io(std::io::Error),
}

impl fmt::Display for InventoryError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::InvalidSku => write!(f, "the SKU is empty"),
            Self::InsufficientStock => write!(f, "not enough stock"),
            Self::Io(error) => write!(f, "I/O error: {error}"),
        }
    }
}

impl std::error::Error for InventoryError {
    fn source(&self) -> Option<&(dyn std::error::Error + 'static)> {
        match self {
            Self::Io(error) => Some(error),
            _ => None,
        }
    }
}

impl From<std::io::Error> for InventoryError {
    fn from(error: std::io::Error) -> Self {
        Self::Io(error)
    }
}
```

## Common compiler fixes

- `cannot assign twice to immutable variable` (E0384): declare `let mut` if mutation is intended; otherwise produce a new binding.
- `mismatched types` (E0308): check especially stray semicolons (an expression becomes `()`), integer widths and `String` vs `&str`.
- `borrowed value does not live long enough`: move ownership or shorten the borrow; do not add arbitrary `'static`.
- `cannot borrow as mutable because it is also borrowed as immutable`: finish the shared read or [split the fields the helper borrows](practitioner-cases.md). Check the smallest failing function before changing a public lifetime.
- `use of moved value`: borrow with `&`/`&mut`, clone when duplication is intended, or redesign ownership.
- `trait bound not satisfied`: add the needed bound or derive/implement the trait; for async spawned tasks, `Send + 'static` is often required.

## Review checklist

- [ ] No sentinel values or unchecked `unwrap` on fallible paths.
- [ ] Borrowed inputs and owned outputs are deliberate; no reflexive cloning.
- [ ] Error enum models caller-relevant failures and preserves source errors.
- [ ] Newtypes/invariants protect important domain values.
- [ ] Any `unsafe` has a `// SAFETY:` rationale and focused tests.
