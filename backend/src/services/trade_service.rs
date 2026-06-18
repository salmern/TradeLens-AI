use uuid::Uuid;
use crate::dto::{CreateTradeRequest, TradeResponse};
use crate::repository::TradeRepository;
use crate::services::RiskService;
use crate::errors::AppError;
use validator::Validate;
use std::sync::Arc;
use log::info;

pub struct TradeService {
    repo: TradeRepository,
    risk_service: Arc<RiskService>,
}

impl TradeService {
    pub fn new(repo: TradeRepository, risk_service: Arc<RiskService>) -> Self {
        Self { repo, risk_service }
    }

    pub async fn record_trade(&self, req: CreateTradeRequest) -> Result<TradeResponse, AppError> {
        req.validate().map_err(|e| AppError::Validation(e.to_string()))?;

        info!("Ingesting trade for agent: {}, pair: {}", req.agent_id, req.pair);

        // Perform risk checks
        self.risk_service.check_trade(
            req.agent_id,
            &req.price,
            &req.quantity,
            &req.confidence,
        ).await?;

        let trade = self.repo.create(
            req.agent_id,
            &req.pair,
            &req.side,
            &req.price,
            &req.quantity,
            &req.confidence,
            req.reason.as_deref(),
        ).await?;

        Ok(TradeResponse {
            id: trade.id,
            agent_id: trade.agent_id,
            pair: trade.pair,
            side: trade.side,
            price: trade.price,
            quantity: trade.quantity,
            confidence: trade.confidence,
            reason: trade.reason,
            timestamp: trade.timestamp,
        })
    }

    pub async fn get_agent_trades(&self, agent_id: Uuid) -> Result<Vec<TradeResponse>, AppError> {
        let trades = self.repo.find_by_agent_id(agent_id).await?;
        
        Ok(trades.into_iter().map(|t| TradeResponse {
            id: t.id,
            agent_id: t.agent_id,
            pair: t.pair,
            side: t.side,
            price: t.price,
            quantity: t.quantity,
            confidence: t.confidence,
            reason: t.reason,
            timestamp: t.timestamp,
        }).collect())
    }
}
