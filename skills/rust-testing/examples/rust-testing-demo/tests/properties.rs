use proptest::prelude::*;
use rust_testing_demo::{normalize, parse_limit};

fn bounded_text() -> impl Strategy<Value = String> {
    prop::collection::vec(any::<char>(), 0..64).prop_map(|chars| chars.into_iter().collect())
}

proptest! {
    #![proptest_config(ProptestConfig::with_cases(64))]

    #[test]
    fn normalize_is_idempotent_and_tidy(input in bounded_text()) {
        let normalized = normalize(&input);
        let normalized_again = normalize(&normalized);

        prop_assert_eq!(normalized_again, normalized.clone());
        prop_assert!(!normalized.starts_with(' '));
        prop_assert!(!normalized.ends_with(' '));
        prop_assert!(!normalized.contains("  "));
        prop_assert!(!normalized.chars().any(|c| c.is_ascii_uppercase()));
        prop_assert!(normalized.len() <= input.len());
    }

    #[test]
    fn parse_limit_roundtrips_decimal(n in 0u32..=1_000_000) {
        let input = format!(" {n}\n");
        prop_assert_eq!(parse_limit(&input), Ok(n));
    }
}
