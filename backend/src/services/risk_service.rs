use uuid::Uuid;
use bigdecimal::{BigDecimal, ToPrimitive};
use crate::dto::RiskAlertResponse;
use crate::repository::RiskRepository;
use crate::errors::AppError;
use log::warn;

pub struct RiskService {
    repo: RiskRepository,
}

impl RiskService {
    pub fn new(repo: RiskRepository) -> Self {
        Self { repo }
    }

    pub async fn check_trade(
        &self,
        agent_id: Uuid,
        _price: &BigDecimal,
        quantity: &BigDecimal,
        confidence: &BigDecimal,
    ) -> Result<(), AppError> {
        // Rule 1: High Quantity Check (Anomaly)
        if quantity.to_f64().unwrap_or(0.0) > 10.0 {
            warn!("Risk Alert: Unusually high quantity requested by agent {}", agent_id);
            self.repo.create_alert(
                agent_id,
                "HIGH_QUANTITY",
                &format!("Quantity {} exceeds threshold of 10.0", quantity),
                "HIGH",
            ).await?;
        }

        // Rule 2: Low Confidence Check
        if confidence.to_f64().unwrap_or(0.0) < 0.2 {
            warn!("Risk Alert: Low confidence trade executed by agent {}", agent_id);
            self.repo.create_alert(
                agent_id,
                "LOW_CONFIDENCE",
                &format!("Confidence {} is below floor of 0.2", confidence),
                "MEDIUM",
            ).await?;
        }

        Ok(())
    }

    pub async fn get_agent_alerts(&self, agent_id: Uuid) -> Result<Vec<RiskAlertResponse>, AppError> {
        let alerts = self.repo.find_by_agent_id(agent_id).await?;
        
        Ok(alerts.into_iter().map(|a| RiskAlertResponse {
            id: a.id,
            agent_id: a.agent_id,
            alert_type: a.alert_type,
            message: a.message,
            severity: a.severity,
            timestamp: a.timestamp,
        }).collect())
    }
}
