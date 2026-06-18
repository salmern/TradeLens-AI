use crate::repository::TradeRepository;
use crate::errors::AppError;
use uuid::Uuid;
use csv::Writer;

pub struct ExportService {
    trade_repo: TradeRepository,
}

impl ExportService {
    pub fn new(trade_repo: TradeRepository) -> Self {
        Self { trade_repo }
    }

    pub async fn export_trades_csv(&self, agent_id: Uuid) -> Result<String, AppError> {
        let trades = self.trade_repo.find_by_agent_id(agent_id).await?;
        
        let mut wtr = Writer::from_writer(vec![]);
        
        // Write header
        wtr.write_record(&["id", "pair", "side", "price", "quantity", "confidence", "timestamp"])
            .map_err(|_| AppError::Internal)?;

        for trade in trades {
            wtr.write_record(&[
                trade.id.to_string(),
                trade.pair,
                trade.side,
                trade.price.to_string(),
                trade.quantity.to_string(),
                trade.confidence.to_string(),
                trade.timestamp.to_rfc3339(),
            ]).map_err(|_| AppError::Internal)?;
        }

        let data = String::from_utf8(wtr.into_inner().map_err(|_| AppError::Internal)?)
            .map_err(|_| AppError::Internal)?;
            
        Ok(data)
    }

    pub async fn export_trades_json(&self, agent_id: Uuid) -> Result<String, AppError> {
        let trades = self.trade_repo.find_by_agent_id(agent_id).await?;
        let json = serde_json::to_string(&trades).map_err(|_| AppError::Internal)?;
        Ok(json)
    }
}
