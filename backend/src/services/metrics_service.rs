use uuid::Uuid;
use bigdecimal::BigDecimal;
use crate::dto::AgentPerformanceResponse;
use crate::repository::TradeRepository;
use crate::errors::AppError;

pub struct MetricsService {
    trade_repo: TradeRepository,
}

impl MetricsService {
    pub fn new(trade_repo: TradeRepository) -> Self {
        Self { trade_repo }
    }

    pub async fn get_agent_performance(&self, agent_id: Uuid) -> Result<AgentPerformanceResponse, AppError> {
        let trades = self.trade_repo.find_by_agent_id(agent_id).await?;
        
        let total_trades = trades.len() as i64;
        if total_trades == 0 {
            return Ok(AgentPerformanceResponse {
                total_trades: 0,
                avg_confidence: BigDecimal::from(0),
                buy_ratio: BigDecimal::from(0),
                sell_ratio: BigDecimal::from(0),
            });
        }

        let mut total_confidence = BigDecimal::from(0);
        let mut buy_count = 0;

        for trade in &trades {
            total_confidence += &trade.confidence;
            if trade.side == "BUY" {
                buy_count += 1;
            }
        }

        let avg_confidence = total_confidence / BigDecimal::from(total_trades);
        let buy_ratio = BigDecimal::from(buy_count) / BigDecimal::from(total_trades);
        let sell_ratio = BigDecimal::from(1) - &buy_ratio;

        Ok(AgentPerformanceResponse {
            total_trades,
            avg_confidence,
            buy_ratio,
            sell_ratio,
        })
    }
}
