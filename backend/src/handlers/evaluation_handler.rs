use actix_web::{get, post, web, HttpResponse, Responder};
use crate::services::EvaluationService;
use crate::errors::AppError;
use std::sync::Arc;
use uuid::Uuid;

pub async fn get_agent_evaluations(
    service: web::Data<Arc<EvaluationService>>,
    path: web::Path<Uuid>,
) -> Result<impl Responder, AppError> {
    let agent_id = path.into_inner();
    let response = service.get_agent_evaluations(agent_id).await?;
    Ok(HttpResponse::Ok().json(response))
}

pub async fn trigger_evaluation(
    service: web::Data<Arc<EvaluationService>>,
    path: web::Path<Uuid>,
) -> Result<impl Responder, AppError> {
    let agent_id = path.into_inner();
    let response = service.generate_evaluation(agent_id).await?;
    Ok(HttpResponse::Ok().json(response))
}
