use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use bigdecimal::BigDecimal;
use sqlx::FromRow;
use uuid::Uuid;

#[derive(Debug, Serialize, Deserialize, FromRow)]
pub struct Trade {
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
