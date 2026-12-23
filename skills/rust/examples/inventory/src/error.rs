// src/error.rs
use std::fmt;

#[derive(Debug)]
pub enum InventoryError {
    InvalidSku,
    InvalidQuantity,
    InvalidStockLine { line: usize },
    InputTooLarge { max_bytes: u64 },
    TooManyRecords { max_records: usize },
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
            Self::InputTooLarge { max_bytes } => {
                write!(f, "stock file exceeds {max_bytes}-byte limit")
            }
            Self::TooManyRecords { max_records } => {
                write!(f, "stock file exceeds {max_records}-record limit")
            }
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
