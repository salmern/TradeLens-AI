use serde::{Deserialize, Serialize};
use bigdecimal::BigDecimal;
use uuid::Uuid;
use chrono::{DateTime, Utc};
use validator::Validate;

#[derive(Debug, Deserialize, Validate)]
pub struct CreateTradeRequest {
    pub agent_id: Uuid,
    #[validate(length(min = 3, max = 15))]
    pub pair: String,
    #[validate(regex(path = *crate::utils::validation::SIDE_REGEX))]
    pub side: String,
    pub price: BigDecimal,
    pub quantity: BigDecimal,
    pub confidence: BigDecimal,
    #[validate(length(max = 200))]
    pub reason: Option<String>,
}

#[derive(Debug, Serialize)]
pub struct TradeResponse {
    pub id: Uuid,
    pub agent_id: Uuid,
    pub pair: String,
    pub side: String,
    pub price: BigDecimal,
    pub quantity: BigDecimal,
    pub confidence: BigDecimal,
    pub reason: Option<String>,
    pub timestamp: DateTime<Utc>,
}
