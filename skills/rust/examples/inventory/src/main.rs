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
