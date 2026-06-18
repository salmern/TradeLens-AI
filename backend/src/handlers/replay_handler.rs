use actix_web::{web, HttpResponse, Responder};
use crate::services::ReplayService;
use crate::dto::ReplayRequest;
use crate::errors::AppError;
use std::sync::Arc;
use uuid::Uuid;

pub async fn replay_history(
    service: web::Data<Arc<ReplayService>>,
    path: web::Path<Uuid>,
    req: web::Json<ReplayRequest>,
) -> Result<impl Responder, AppError> {
    let agent_id = path.into_inner();
    let response = service.replay_agent_history(agent_id, req.into_inner()).await?;
    Ok(HttpResponse::Ok().json(response))
}
