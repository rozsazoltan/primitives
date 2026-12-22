# Worked Rust example: inventory library and CLI

A std-only Cargo package with a small typed domain, explicit errors, iterator-based loading, unit/integration/doc tests, and an optional async extension. It compiles as a library and a binary; replace the sample data path with real application input.

## Layout

```text
Cargo.toml
stock.csv
src/
  error.rs
  lib.rs
  main.rs
  stock.rs
tests/
  inventory.rs
```

## `Cargo.toml`

```toml
[package]
name = "inventory"
version = "0.1.0"
edition = "2024"

[dependencies]
# std-only example. Add a crate only for a concrete need and verify its current MSRV.
# For the async extension below (optional):
# tokio = { version = "1", features = ["rt-multi-thread", "macros", "time"] }
```

## Library code

```rust
//! Typed inventory movements with overflow and stock checks.
//!
//! ```
//! use std::collections::HashMap;
//! use inventory::{InventoryError, Movement, Sku, apply_movement};
//! # fn main() -> Result<(), InventoryError> {
//! let sku = Sku::parse("widget-1")?;
//! let mut stock = HashMap::new();
//! apply_movement(&mut stock, sku, Movement::Receive(4))?;
//! assert_eq!(stock.values().copied().sum::<u32>(), 4);
//! # Ok(())
//! # }
//! ```

pub mod error;
pub mod stock;

pub use error::InventoryError;
pub use stock::{Movement, Sku, apply_movement, load_stock, total_units};
```

```rust
// src/error.rs
use std::fmt;

#[derive(Debug)]
pub enum InventoryError {
    InvalidSku,
    InvalidQuantity,
    InvalidStockLine { line: usize },
    Overflow,
    InsufficientStock { requested: u32, available: u32 },
    Join(String),
    Timeout,
    Io(std::io::Error),
}

impl fmt::Display for InventoryError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::InvalidSku => write!(f, "the SKU is empty"),
            Self::InvalidQuantity => write!(f, "quantity must be positive"),
            Self::InvalidStockLine { line } => write!(f, "invalid stock line {line}"),
            Self::Overflow => write!(f, "stock quantity overflow"),
            Self::InsufficientStock {
                requested,
                available,
            } => {
                write!(f, "cannot ship {requested}; only {available} available")
            }
            Self::Join(message) => write!(f, "background task failed: {message}"),
            Self::Timeout => write!(f, "operation timed out"),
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

```rust
// src/stock.rs
use std::collections::HashMap;
use std::fs;
use std::path::Path;

use crate::InventoryError;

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

    pub fn as_str(&self) -> &str {
        &self.0
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Movement {
    Receive(u32),
    Ship(u32),
}

/// Applies one movement and returns the new quantity for the SKU.
pub fn apply_movement(
    stock: &mut HashMap<Sku, u32>,
    sku: Sku,
    movement: Movement,
) -> Result<u32, InventoryError> {
    if matches!(movement, Movement::Receive(0) | Movement::Ship(0)) {
        return Err(InventoryError::InvalidQuantity);
    }

    let current = stock.get(&sku).copied().unwrap_or(0);
    let next = match movement {
        Movement::Receive(amount) => current
            .checked_add(amount)
            .ok_or(InventoryError::Overflow)?,
        Movement::Ship(amount) => {
            current
                .checked_sub(amount)
                .ok_or(InventoryError::InsufficientStock {
                    requested: amount,
                    available: current,
                })?
        }
    };
    stock.insert(sku, next);
    Ok(next)
}

pub fn total_units(stock: &HashMap<Sku, u32>) -> u64 {
    stock.values().map(|&quantity| u64::from(quantity)).sum()
}

/// Loads `SKU,quantity` lines. Comments and blank lines are ignored.
pub fn load_stock(path: &Path) -> Result<HashMap<Sku, u32>, InventoryError> {
    let raw = fs::read_to_string(path)?;
    let mut stock = HashMap::new();

    for (index, line) in raw.lines().enumerate() {
        let line_number = index + 1;
        let line = line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let (raw_sku, raw_quantity) = line
            .split_once(',')
            .ok_or(InventoryError::InvalidStockLine { line: line_number })?;
        let sku = Sku::parse(raw_sku)?;
        let quantity: u32 = raw_quantity
            .trim()
            .parse()
            .map_err(|_| InventoryError::InvalidStockLine { line: line_number })?;
        if quantity == 0 {
            return Err(InventoryError::InvalidQuantity);
        }
        apply_movement(&mut stock, sku, Movement::Receive(quantity))?;
    }

    Ok(stock)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn normalizes_sku() {
        assert_eq!(Sku::parse(" widget-1 ").unwrap().as_str(), "WIDGET-1");
    }

    #[test]
    fn rejects_empty_sku() {
        assert!(matches!(Sku::parse("  "), Err(InventoryError::InvalidSku)));
    }

    #[test]
    fn shipping_more_than_stock_keeps_quantity() {
        let sku = Sku::parse("widget-1").unwrap();
        let mut stock = HashMap::from([(sku.clone(), 2)]);
        let result = apply_movement(&mut stock, sku.clone(), Movement::Ship(3));
        assert!(matches!(
            result,
            Err(InventoryError::InsufficientStock {
                requested: 3,
                available: 2
            })
        ));
        assert_eq!(stock.get(&sku).copied(), Some(2));
    }

    #[test]
    fn rejects_zero_movements_without_changing_stock() {
        let sku = Sku::parse("widget-1").unwrap();
        let mut stock = HashMap::from([(sku.clone(), 2)]);

        for movement in [Movement::Receive(0), Movement::Ship(0)] {
            assert!(matches!(
                apply_movement(&mut stock, sku.clone(), movement),
                Err(InventoryError::InvalidQuantity)
            ));
        }
        assert_eq!(stock.get(&sku).copied(), Some(2));
    }
}
```

```rust
// src/main.rs
use std::env;
use std::path::PathBuf;

use inventory::{InventoryError, Movement, Sku, apply_movement, load_stock, total_units};

fn run() -> Result<(), InventoryError> {
    let path = env::args_os()
        .nth(1)
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("stock.csv"));

    let mut stock = load_stock(&path)?;
    let sku = Sku::parse("widget-1")?;
    let remaining = apply_movement(&mut stock, sku, Movement::Ship(2))?;

    println!(
        "shipped 2; remaining {remaining}; total {}",
        total_units(&stock)
    );
    Ok(())
}

fn main() {
    if let Err(error) = run() {
        eprintln!("error: {error}");
        std::process::exit(1);
    }
}
```

```text
# stock.csv
widget-1,5
gadget-2,3
```

## Integration tests

```rust
// tests/inventory.rs
use std::collections::HashMap;

use inventory::{InventoryError, Movement, Sku, apply_movement, total_units};

#[test]
fn applies_receive_and_ship_through_the_public_api() {
    let sku = Sku::parse("widget-1").unwrap();
    let mut stock = HashMap::new();

    assert_eq!(
        apply_movement(&mut stock, sku.clone(), Movement::Receive(5)).unwrap(),
        5
    );
    assert_eq!(
        apply_movement(&mut stock, sku, Movement::Ship(2)).unwrap(),
        3
    );
    assert_eq!(total_units(&stock), 3);
}

#[test]
fn rejects_insufficient_ship() {
    let sku = Sku::parse("widget-1").unwrap();
    let mut stock = HashMap::from([(sku.clone(), 1)]);

    assert!(matches!(
        apply_movement(&mut stock, sku, Movement::Ship(2)),
        Err(InventoryError::InsufficientStock {
            requested: 2,
            available: 1
        })
    ));
}
```

## Optional Tokio extension

Add the Tokio dependency shown in `Cargo.toml` and `pub mod tokio_extension;` to `src/lib.rs`. Put the wrapper in `src/tokio_extension.rs`:

```rust
// src/tokio_extension.rs
use std::collections::HashMap;
use std::path::PathBuf;

use tokio::task;
use tokio::time::{Duration, timeout};

use crate::InventoryError;
use crate::stock::{Sku, load_stock};

pub async fn load_stock_with_deadline(path: PathBuf) -> Result<HashMap<Sku, u32>, InventoryError> {
    let handle = task::spawn_blocking(move || load_stock(&path));

    match timeout(Duration::from_secs(2), handle).await {
        Ok(joined) => joined.map_err(|error| InventoryError::Join(error.to_string()))?,
        Err(_) => Err(InventoryError::Timeout),
    }
}
```

A timeout stops waiting; it does not stop a `spawn_blocking` closure that has started. Keep blocking work bounded or add cooperative cancellation when the work must stop.

This keeps blocking filesystem work off the async reactor and propagates errors instead of panicking. For concurrent independent operations, use `tokio::join!`/`try_join!` or Laravel Rust's `task::try_join!` in a Laravel Rust app; bound fan-out.

## Laravel Rust beta slice

For an operations-only global metric, aggregate in SQL instead of loading model rows. This assumes the existing route enforces operator authorization and counts every row visible to its database connection; it does not apply tenant or soft-delete filters. The scalar result bounds application-side data, but `COUNT` may still scan rows. See the [Laravel Rust query docs](https://laravel.com/rust/docs/queries).

```rust
use laravel::db;

// Inside an existing async handler with compatible error propagation:
let users: u64 = db::table("users").count().await?;
```

## Verification

```bash
cargo fmt --check
cargo clippy --all-targets --all-features -- -D warnings
cargo test
cargo doc --no-deps
cargo run -- stock.csv
```

Expected behavior: two demo tests plus unit/doc tests pass; the CLI ships 2 units from `widget-1` and prints the remaining and total counts; an invalid line produces an explicit error and exit code 1.

## Upgrade exercise

Change the edition or update a dependency only in a branch; run the commands above using [upgrading.md](upgrading.md). For Laravel Rust, follow the bundled `docs/upgrade.md` and the generated upgrading skill rather than guessing from old examples.
