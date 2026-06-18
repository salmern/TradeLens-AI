use sqlx::PgPool;
use uuid::Uuid;
use crate::models::RiskAlert;
use crate::errors::AppError;

#[derive(Clone)]
pub struct RiskRepository {
    pool: PgPool,
}

impl RiskRepository {
    pub fn new(pool: PgPool) -> Self {
        Self { pool }
    }

    pub async fn create_alert(
        &self,
        agent_id: Uuid,
        alert_type: &str,
        message: &str,
        severity: &str,
    ) -> Result<RiskAlert, AppError> {
        let alert = sqlx::query_as::<_, RiskAlert>(
            "INSERT INTO risk_alerts (agent_id, alert_type, message, severity) VALUES ($1, $2, $3, $4) RETURNING id, agent_id, alert_type, message, severity, timestamp"
        )
        .bind(agent_id)
        .bind(alert_type)
        .bind(message)
        .bind(severity)
        .fetch_one(&self.pool)
        .await?;

        Ok(alert)
    }

    pub async fn find_by_agent_id(&self, agent_id: Uuid) -> Result<Vec<RiskAlert>, AppError> {
        let alerts = sqlx::query_as::<_, RiskAlert>(
            "SELECT id, agent_id, alert_type, message, severity, timestamp FROM risk_alerts WHERE agent_id = $1 ORDER BY timestamp DESC"
        )
        .bind(agent_id)
        .fetch_all(&self.pool)
        .await?;

        Ok(alerts)
    }
}
