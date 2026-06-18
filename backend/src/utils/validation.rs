use lazy_static::lazy_static;
use regex::Regex;

lazy_static! {
    pub static ref SIDE_REGEX: Regex = Regex::new(r"^(BUY|SELL)$").unwrap();
}
