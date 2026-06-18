use actix_web::{web, HttpResponse, Responder};
use crate::dto::CreateAgentRequest;
use crate::services::AgentService;
use crate::errors::AppError;
use std::sync::Arc;

pub async fn register_agent(
    service: web::Data<Arc<AgentService>>,
    req: web::Json<CreateAgentRequest>,
) -> Result<impl Responder, AppError> {
    let response = service.register_agent(req.into_inner()).await?;
    Ok(HttpResponse::Created().json(response))
}

pub async fn list_agents(
    service: web::Data<Arc<AgentService>>,
) -> Result<impl Responder, AppError> {
    let response = service.list_agents().await?;
    Ok(HttpResponse::Ok().json(response))
}
