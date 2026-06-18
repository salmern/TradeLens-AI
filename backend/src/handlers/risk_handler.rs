use actix_web::{web, HttpResponse, Responder};
use crate::services::RiskService;
use crate::errors::AppError;
use std::sync::Arc;
use uuid::Uuid;

pub async fn get_agent_alerts(
    service: web::Data<Arc<RiskService>>,
    path: web::Path<Uuid>,
) -> Result<impl Responder, AppError> {
    let agent_id = path.into_inner();
    let response = service.get_agent_alerts(agent_id).await?;
    Ok(HttpResponse::Ok().json(response))
}
