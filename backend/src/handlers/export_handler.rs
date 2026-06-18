use actix_web::{web, HttpResponse, Responder};
use crate::services::ExportService;
use crate::errors::AppError;
use std::sync::Arc;
use uuid::Uuid;
use serde::Deserialize;

#[derive(Deserialize)]
pub struct ExportQuery {
    pub agent_id: Uuid,
    pub format: Option<String>,
}

pub async fn export_report(
    service: web::Data<Arc<ExportService>>,
    query: web::Query<ExportQuery>,
) -> Result<impl Responder, AppError> {
    let format = query.format.clone().unwrap_or_else(|| "json".to_string());
    
    match format.as_str() {
        "csv" => {
            let csv_data = service.export_trades_csv(query.agent_id).await?;
            Ok(HttpResponse::Ok()
                .content_type("text/csv")
                .insert_header(("Content-Disposition", "attachment; filename=\"report.csv\""))
                .body(csv_data))
        },
        _ => {
            let json_data = service.export_trades_json(query.agent_id).await?;
            Ok(HttpResponse::Ok()
                .content_type("application/json")
                .body(json_data))
        }
    }
}
