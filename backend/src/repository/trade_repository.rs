use sqlx::PgPool;
use uuid::Uuid;
use bigdecimal::BigDecimal;
use crate::models::Trade;
use crate::errors::AppError;

#[derive(Clone)]
pub struct TradeRepository {
    pool: PgPool,
}

impl TradeRepository {
    pub fn new(pool: PgPool) -> Self {
        Self { pool }
    }

    pub async fn create(
        &self,
        agent_id: Uuid,
        pair: &str,
        side: &str,
        price: &BigDecimal,
        quantity: &BigDecimal,
        confidence: &BigDecimal,
        reason: Option<&str>,
    ) -> Result<Trade, AppError> {
        let trade = sqlx::query_as::<_, Trade>(
            r#"
            INSERT INTO trades (agent_id, pair, side, price, quantity, confidence, reason)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id, agent_id, pair, side, price, quantity, confidence, reason, timestamp
            "#
        )
        .bind(agent_id)
        .bind(pair)
        .bind(side)
        .bind(price)
        .bind(quantity)
        .bind(confidence)
        .bind(reason)
        .fetch_one(&self.pool)
        .await?;

        Ok(trade)
    }

    pub async fn find_by_agent_id(&self, agent_id: Uuid) -> Result<Vec<Trade>, AppError> {
        let trades = sqlx::query_as::<_, Trade>(
            "SELECT id, agent_id, pair, side, price, quantity, confidence, reason, timestamp FROM trades WHERE agent_id = $1 ORDER BY timestamp DESC"
        )
        .bind(agent_id)
        .fetch_all(&self.pool)
        .await?;

        Ok(trades)
    }
}
