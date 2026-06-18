use serde::Serialize;
use uuid::Uuid;
use chrono::{DateTime, Utc};

#[derive(Debug, Serialize)]
pub struct EvaluationResponse {
    pub id: Uuid,
    pub agent_id: Uuid,
    pub total_trades: i64,
    pub success_rate: f64,
    pub summary: String,
    pub optimization_tips: Vec<String>,
    pub created_at: DateTime<Utc>,
}
