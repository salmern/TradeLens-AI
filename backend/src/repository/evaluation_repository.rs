use sqlx::PgPool;
use uuid::Uuid;
use crate::models::EvaluationReport;
use crate::errors::AppError;

pub struct EvaluationRepository {
    pool: PgPool,
}

impl EvaluationRepository {
    pub fn new(pool: PgPool) -> Self {
        Self { pool }
    }

    pub async fn create_report(
        &self,
        agent_id: Uuid,
        total_trades: i64,
        success_rate: f64,
        summary: &str,
        tips: &[String],
    ) -> Result<EvaluationReport, AppError> {
        let report = sqlx::query_as::<_, EvaluationReport>(
            "INSERT INTO evaluation_reports (agent_id, total_trades, success_rate, summary, optimization_tips) VALUES ($1, $2, $3, $4, $5) RETURNING id, agent_id, total_trades, success_rate, summary, optimization_tips, created_at"
        )
        .bind(agent_id)
        .bind(total_trades)
        .bind(success_rate)
        .bind(summary)
        .bind(tips)
        .fetch_one(&self.pool)
        .await?;

        Ok(report)
    }

    pub async fn find_by_agent_id(&self, agent_id: Uuid) -> Result<Vec<EvaluationReport>, AppError> {
        let reports = sqlx::query_as::<_, EvaluationReport>(
            "SELECT id, agent_id, total_trades, success_rate, summary, optimization_tips, created_at FROM evaluation_reports WHERE agent_id = $1 ORDER BY created_at DESC"
        )
        .bind(agent_id)
        .fetch_all(&self.pool)
        .await?;

        Ok(reports)
    }
}
