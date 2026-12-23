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
