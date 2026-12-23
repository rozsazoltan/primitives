//! Small deterministic example for the rust-testing skill.
//!
//! # Examples
//!
//! ```
//! use rust_testing_demo::normalize;
//!
//! assert_eq!(normalize("  Hello\tWORLD\n"), "hello world");
//! ```

/// Error returned by [`parse_limit`].
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ParseLimitError {
    /// Input was empty after trimming whitespace.
    Empty,
    /// Input was not a valid `u32`.
    InvalidDigit,
}

/// Collapses ASCII whitespace into single spaces and lowercases ASCII letters.
///
/// ```
/// use rust_testing_demo::normalize;
///
/// assert_eq!(normalize("  A \t b\nC  "), "a b c");
/// assert_eq!(normalize("  "), "");
/// ```
pub fn normalize(input: &str) -> String {
    collapse_tokens(input)
        .into_iter()
        .map(|token| token.to_ascii_lowercase())
        .collect::<Vec<_>>()
        .join(" ")
}

/// Parses a non-negative integer after trimming surrounding whitespace.
///
/// ```
/// use rust_testing_demo::{parse_limit, ParseLimitError};
///
/// assert_eq!(parse_limit(" 42 "), Ok(42));
/// assert_eq!(parse_limit("x"), Err(ParseLimitError::InvalidDigit));
/// ```
pub fn parse_limit(input: &str) -> Result<u32, ParseLimitError> {
    let trimmed = input.trim();
    if trimmed.is_empty() {
        return Err(ParseLimitError::Empty);
    }
    trimmed
        .parse::<u32>()
        .map_err(|_| ParseLimitError::InvalidDigit)
}

fn collapse_tokens(input: &str) -> Vec<&str> {
    input.split_ascii_whitespace().collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn collapse_tokens_splits_ascii_whitespace() {
        assert_eq!(collapse_tokens(" A\tb\nC "), vec!["A", "b", "C"]);
    }

    #[test]
    fn parse_limit_reports_empty_and_invalid() {
        assert_eq!(parse_limit(" \t"), Err(ParseLimitError::Empty));
        assert_eq!(parse_limit("-1"), Err(ParseLimitError::InvalidDigit));
        assert_eq!(
            parse_limit("4294967296"),
            Err(ParseLimitError::InvalidDigit)
        );
    }
}
