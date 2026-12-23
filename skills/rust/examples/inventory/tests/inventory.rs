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
