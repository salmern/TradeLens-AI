use uuid::Uuid;
use crate::dto::{AgentResponse, CreateAgentRequest};
use crate::repository::AgentRepository;
use crate::errors::AppError;
use validator::Validate;

pub struct AgentService {
    repo: AgentRepository,
}

impl AgentService {
    pub fn new(repo: AgentRepository) -> Self {
        Self { repo }
    }

    pub async fn register_agent(&self, req: CreateAgentRequest) -> Result<AgentResponse, AppError> {
        req.validate().map_err(|e| AppError::Validation(e.to_string()))?;
        let agent = self.repo.create(&req.name, &req.strategy_type).await?;
        
        Ok(AgentResponse {
            id: agent.id,
            name: agent.name,
            strategy_type: agent.strategy_type,
            created_at: agent.created_at,
        })
    }

    pub async fn list_agents(&self) -> Result<Vec<AgentResponse>, AppError> {
        let agents = self.repo.find_all().await?;
        
        Ok(agents.into_iter().map(|a| AgentResponse {
            id: a.id,
            name: a.name,
            strategy_type: a.strategy_type,
            created_at: a.created_at,
        }).collect())
    }

    pub async fn get_agent(&self, id: Uuid) -> Result<AgentResponse, AppError> {
        let agent = self.repo.find_by_id(id).await?
            .ok_or_else(|| AppError::NotFound(format!("Agent with ID {} not found", id)))?;
        
        Ok(AgentResponse {
            id: agent.id,
            name: agent.name,
            strategy_type: agent.strategy_type,
            created_at: agent.created_at,
        })
    }
}
