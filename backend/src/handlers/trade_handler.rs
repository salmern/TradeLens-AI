use actix_web::{web, HttpResponse, Responder};
use crate::dto::CreateTradeRequest;
use crate::services::TradeService;
use crate::errors::AppError;
use std::sync::Arc;
use uuid::Uuid;

pub async fn record_trade(
    service: web::Data<Arc<TradeService>>,
    req: web::Json<CreateTradeRequest>,
) -> Result<impl Responder, AppError> {
    let response = service.record_trade(req.into_inner()).await?;
    Ok(HttpResponse::Created().json(response))
}

pub async fn get_agent_trades(
    service: web::Data<Arc<TradeService>>,
    path: web::Path<Uuid>,
) -> Result<impl Responder, AppError> {
    let agent_id = path.into_inner();
    let response = service.get_agent_trades(agent_id).await?;
    Ok(HttpResponse::Ok().json(response))
}
