// src/stock.rs
use std::collections::HashMap;
use std::fs::File;
use std::io::{BufRead, BufReader};
use std::path::Path;

use crate::InventoryError;

const MAX_INPUT_BYTES: u64 = 1_048_576;
const MAX_RECORDS: usize = 10_000;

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

/// Streams up to 1 MiB and 10,000 non-comment records.
/// Comments and blank lines count toward the byte limit, not the record limit.
/// Repeated normalized SKUs add quantities; overflow returns `InventoryError::Overflow`.
pub fn load_stock(path: &Path) -> Result<HashMap<Sku, u32>, InventoryError> {
    let file = File::open(path)?;
    load_stock_from(BufReader::new(file), MAX_INPUT_BYTES, MAX_RECORDS)
}

fn load_stock_from<R: BufRead>(
    reader: R,
    max_bytes: u64,
    max_records: usize,
) -> Result<HashMap<Sku, u32>, InventoryError> {
    let mut reader = reader.take(max_bytes.saturating_add(1));
    let mut stock = HashMap::new();
    let mut bytes_read = 0_u64;
    let mut records = 0_usize;
    let mut line_number = 0_usize;
    let mut line = String::new();

    loop {
        line.clear();
        let line_bytes = reader.read_line(&mut line)?;
        if line_bytes == 0 {
            break;
        }
        line_number += 1;
        bytes_read +=
            u64::try_from(line_bytes).map_err(|_| InventoryError::InputTooLarge { max_bytes })?;
        if bytes_read > max_bytes {
            return Err(InventoryError::InputTooLarge { max_bytes });
        }

        let line = line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        records += 1;
        if records > max_records {
            return Err(InventoryError::TooManyRecords { max_records });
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

    #[test]
    fn duplicate_normalized_skus_add_quantities() {
        let stock =
            load_stock_from(std::io::Cursor::new("widget-1,2\n WIDGET-1 ,3\n"), 64, 2).unwrap();

        assert_eq!(stock.get(&Sku::parse("widget-1").unwrap()), Some(&5));
    }

    #[test]
    fn duplicate_sku_overflow_is_rejected() {
        let result = load_stock_from(
            std::io::Cursor::new("widget-1,4294967295\nWIDGET-1,1\n"),
            64,
            2,
        );

        assert!(matches!(result, Err(InventoryError::Overflow)));
    }

    #[test]
    fn rejects_input_over_byte_limit() {
        let result = load_stock_from(std::io::Cursor::new("widget-1,1"), 9, 1);

        assert!(matches!(
            result,
            Err(InventoryError::InputTooLarge { max_bytes: 9 })
        ));
    }

    #[test]
    fn rejects_records_over_record_limit() {
        let result = load_stock_from(std::io::Cursor::new("widget-1,1\ngadget-2,2\n"), 64, 1);

        assert!(matches!(
            result,
            Err(InventoryError::TooManyRecords { max_records: 1 })
        ));
    }

    #[test]
    fn malformed_line_keeps_physical_line_number() {
        let result = load_stock_from(std::io::Cursor::new("# comment\nnot-a-record\n"), 64, 1);

        assert!(matches!(
            result,
            Err(InventoryError::InvalidStockLine { line: 2 })
        ));
    }
}
