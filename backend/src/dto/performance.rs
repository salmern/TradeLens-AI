use serde::Serialize;
use bigdecimal::BigDecimal;

#[derive(Debug, Serialize)]
pub struct AgentPerformanceResponse {
    pub total_trades: i64,
    pub avg_confidence: BigDecimal,
    pub buy_ratio: BigDecimal,
    pub sell_ratio: BigDecimal,
}
