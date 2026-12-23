// examples/bounded-async/src/inventory_deadline.rs
use std::collections::HashMap;
use std::path::PathBuf;

use inventory::InventoryError;
use inventory::stock::{Sku, load_stock};
use tokio::task;
use tokio::time::{Duration, timeout};

pub async fn load_stock_with_deadline(path: PathBuf) -> Result<HashMap<Sku, u32>, InventoryError> {
    let handle = task::spawn_blocking(move || load_stock(&path));

    match timeout(Duration::from_secs(2), handle).await {
        Ok(joined) => joined.map_err(|error| InventoryError::Join(error.to_string()))?,
        Err(_) => Err(InventoryError::Timeout),
    }
}
