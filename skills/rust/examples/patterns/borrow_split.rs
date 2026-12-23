mod borrow_split {
    use std::collections::BTreeMap;

    #[derive(Debug, Default)]
    struct PriceBook {
        prices: BTreeMap<String, u32>,
        lookups: u32,
    }

    impl PriceBook {
        fn lookup(&mut self, sku: &str) -> Option<u32> {
            let Self { prices, lookups } = self;
            let price = *prices.get(sku)?;
            *lookups = lookups.checked_add(1)?;
            Some(price)
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn counts_only_successful_lookups() {
            let mut book = PriceBook {
                prices: BTreeMap::from([("widget-1".to_string(), 5)]),
                lookups: 0,
            };
            assert_eq!(book.lookup("widget-1"), Some(5));
            assert_eq!(book.lookup("missing"), None);
            assert_eq!(book.lookups, 1);
        }
    }
}
