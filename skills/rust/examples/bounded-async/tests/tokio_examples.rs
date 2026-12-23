use std::path::PathBuf;

use bounded_async::inventory_deadline::load_stock_with_deadline;
use inventory::total_units;

use tokio::task;
use tokio::time::{Duration, timeout};

async fn load_total() -> Result<u32, String> {
    let result = timeout(
        Duration::from_secs(5),
        task::spawn_blocking(|| {
            // blocking or CPU-heavy work belongs here, not on the reactor
            (1..=1000).sum::<u32>()
        }),
    )
    .await
    .map_err(|_| "operation timed out".to_string())?
    .map_err(|error| format!("join error: {error}"))?;

    Ok(result)
}

#[tokio::test]
async fn data_concurrency_example_returns_total() {
    assert_eq!(load_total().await, Ok(500_500));
}

#[tokio::test]
async fn inventory_example_loads_stock() {
    let path = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../inventory/stock.csv");
    let stock = load_stock_with_deadline(path).await.unwrap();
    assert_eq!(total_units(&stock), 8);
}
