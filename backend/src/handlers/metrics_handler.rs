use actix_web::{web, HttpResponse, Responder};
use crate::services::MetricsService;
use crate::errors::AppError;
use std::sync::Arc;
use uuid::Uuid;

pub async fn get_agent_performance(
    service: web::Data<Arc<MetricsService>>,
    path: web::Path<Uuid>,
) -> Result<impl Responder, AppError> {
    let agent_id = path.into_inner();
    let response = service.get_agent_performance(agent_id).await?;
    Ok(HttpResponse::Ok().json(response))
}
