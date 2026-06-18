use serde::{Deserialize, Serialize};
use chrono::{DateTime, Utc};
use uuid::Uuid;
use crate::dto::TradeResponse;

#[derive(Debug, Deserialize)]
pub struct ReplayRequest {
    pub start_time: DateTime<Utc>,
    pub end_time: DateTime<Utc>,
}

#[derive(Debug, Serialize)]
pub struct ReplayResponse {
    pub agent_id: Uuid,
    pub total_replayed: usize,
    pub trades: Vec<TradeResponse>,
}
