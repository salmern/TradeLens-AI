use uuid::Uuid;
use crate::dto::EvaluationResponse;
use crate::repository::{EvaluationRepository, TradeRepository};
use crate::errors::AppError;

pub struct EvaluationService {
    repo: EvaluationRepository,
    trade_repo: TradeRepository,
}

impl EvaluationService {
    pub fn new(repo: EvaluationRepository, trade_repo: TradeRepository) -> Self {
        Self { repo, trade_repo }
    }

    pub async fn generate_evaluation(&self, agent_id: Uuid) -> Result<EvaluationResponse, AppError> {
        let trades = self.trade_repo.find_by_agent_id(agent_id).await?;
        let total_trades = trades.len() as i64;
        
        if total_trades == 0 {
            return Err(AppError::NotFound(format!("No trades found for agent {}", agent_id)));
        }

        let buy_count = trades.iter().filter(|t| t.side == "BUY").count() as i64;
        let success_rate = (buy_count as f64 / total_trades as f64) * 100.0; // Dummy logic for now

        let summary = format!("Agent has executed {} trades with a buy ratio of {:.2}%.", total_trades, success_rate);
        
        let mut tips = vec![
            "Consider diversifying trading pairs.".to_string(),
        ];
        
        if success_rate > 50.0 {
            tips.push("Strategy shows healthy accumulation bias.".to_string());
        } else {
            tips.push("High sell concentration; verify strategy exit logic.".to_string());
        }

        let report = self.repo.create_report(
            agent_id,
            total_trades,
            success_rate,
            &summary,
            &tips,
        ).await?;

        Ok(EvaluationResponse {
            id: report.id,
            agent_id: report.agent_id,
            total_trades: report.total_trades,
            success_rate: report.success_rate,
            summary: report.summary,
            optimization_tips: report.optimization_tips,
            created_at: report.created_at,
        })
    }

    pub async fn get_agent_evaluations(&self, agent_id: Uuid) -> Result<Vec<EvaluationResponse>, AppError> {
        let reports = self.repo.find_by_agent_id(agent_id).await?;
        
        Ok(reports.into_iter().map(|r| EvaluationResponse {
            id: r.id,
            agent_id: r.agent_id,
            total_trades: r.total_trades,
            success_rate: r.success_rate,
            summary: r.summary,
            optimization_tips: r.optimization_tips,
            created_at: r.created_at,
        }).collect())
    }
}
