use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use uuid::Uuid;

#[derive(Debug, Serialize, Deserialize, FromRow)]
pub struct EvaluationReport {
    pub id: Uuid,
    pub agent_id: Uuid,
    pub total_trades: i64,
    pub success_rate: f64,
    pub summary: String,
    pub optimization_tips: Vec<String>,
    pub created_at: DateTime<Utc>,
}
