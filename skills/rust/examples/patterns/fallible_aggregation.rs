mod fallible_aggregation {
    use std::collections::BTreeMap;

    #[derive(Debug, PartialEq, Eq)]
    struct Overflow;

    fn sum_by_key<'a>(rows: &[(&'a str, u32)]) -> Result<BTreeMap<&'a str, u32>, Overflow> {
        rows.iter()
            .try_fold(BTreeMap::new(), |mut totals, &(key, amount)| {
                let total = totals.entry(key).or_insert(0_u32);
                *total = total.checked_add(amount).ok_or(Overflow)?;
                Ok(totals)
            })
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn sums_repeated_keys() {
            let rows = [("a", 2), ("b", 1), ("a", 3)];
            assert_eq!(sum_by_key(&rows), Ok(BTreeMap::from([("a", 5), ("b", 1)])));
        }

        #[test]
        fn rejects_overflow_instead_of_wrapping() {
            let rows = [("a", u32::MAX), ("a", 1)];
            assert_eq!(sum_by_key(&rows), Err(Overflow));
        }
    }
}
