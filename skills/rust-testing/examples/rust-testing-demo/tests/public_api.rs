mod common;

use rust_testing_demo::{ParseLimitError, parse_limit};

#[test]
fn public_normalization_uses_fixture() {
    let raw = include_str!("fixtures/sample.txt");
    assert_eq!(common::normalize_sample(raw), "release candidate");
}

#[test]
fn public_parse_limit_contract() {
    assert_eq!(parse_limit(" 42 "), Ok(42));
    assert_eq!(parse_limit(" \t"), Err(ParseLimitError::Empty));
    assert_eq!(parse_limit("-1"), Err(ParseLimitError::InvalidDigit));
}
