use sqlx::PgPool;
use uuid::Uuid;
use crate::models::Agent;
use crate::errors::AppError;

#[derive(Clone)]
pub struct AgentRepository {
    pool: PgPool,
}

impl AgentRepository {
    pub fn new(pool: PgPool) -> Self {
        Self { pool }
    }

    pub async fn create(&self, name: &str, strategy_type: &str) -> Result<Agent, AppError> {
        let agent = sqlx::query_as::<_, Agent>(
            "INSERT INTO agents (name, strategy_type) VALUES ($1, $2) RETURNING id, name, strategy_type, created_at"
        )
        .bind(name)
        .bind(strategy_type)
        .fetch_one(&self.pool)
        .await?;

        Ok(agent)
    }

    pub async fn find_all(&self) -> Result<Vec<Agent>, AppError> {
        let agents = sqlx::query_as::<_, Agent>(
            "SELECT id, name, strategy_type, created_at FROM agents ORDER BY created_at DESC"
        )
        .fetch_all(&self.pool)
        .await?;

        Ok(agents)
    }

    pub async fn find_by_id(&self, id: Uuid) -> Result<Option<Agent>, AppError> {
        let agent = sqlx::query_as::<_, Agent>(
            "SELECT id, name, strategy_type, created_at FROM agents WHERE id = $1"
        )
        .bind(id)
        .fetch_optional(&self.pool)
        .await?;

        Ok(agent)
    }
}
