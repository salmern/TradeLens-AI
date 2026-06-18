use uuid::Uuid;
use crate::dto::{ReplayRequest, ReplayResponse, TradeResponse};
use crate::repository::TradeRepository;
use crate::errors::AppError;

pub struct ReplayService {
    trade_repo: TradeRepository,
}

impl ReplayService {
    pub fn new(trade_repo: TradeRepository) -> Self {
        Self { trade_repo }
    }

    pub async fn replay_agent_history(
        &self,
        agent_id: Uuid,
        req: ReplayRequest,
    ) -> Result<ReplayResponse, AppError> {
        let trades = self.trade_repo.find_by_agent_id(agent_id).await?;
        
        // Filter by time range
        let filtered_trades: Vec<TradeResponse> = trades
            .into_iter()
            .filter(|t| t.timestamp >= req.start_time && t.timestamp <= req.end_time)
            .map(|t| TradeResponse {
                id: t.id,
                agent_id: t.agent_id,
                pair: t.pair,
                side: t.side,
                price: t.price,
                quantity: t.quantity,
                confidence: t.confidence,
                reason: t.reason,
                timestamp: t.timestamp,
            })
            .collect();

        Ok(ReplayResponse {
            agent_id,
            total_replayed: filtered_trades.len(),
            trades: filtered_trades,
        })
    }
}
