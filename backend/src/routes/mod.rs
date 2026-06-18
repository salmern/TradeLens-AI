use actix_web::web;
use crate::handlers::{agent_handler, evaluation_handler, metrics_handler, export_handler,risk_handler, replay_handler, trade_handler};

pub fn config(cfg: &mut web::ServiceConfig) {
    cfg.service(
        web::scope("/api")
            .service(
                web::scope("/agents")
                    .route("", web::post().to(agent_handler::register_agent))
                    .route("", web::get().to(agent_handler::list_agents))
                    .route("/{id}/trades", web::get().to(trade_handler::get_agent_trades))
                    .route("/{id}/performance", web::get().to(metrics_handler::get_agent_performance))
                    .route("/{id}/alerts", web::get().to(risk_handler::get_agent_alerts))
                    .route("/{id}/evaluations", web::get().to(evaluation_handler::get_agent_evaluations))
                    .route("/{id}/evaluate", web::post().to(evaluation_handler::trigger_evaluation))
                    .route("/{id}/replay", web::post().to(replay_handler::replay_history))
            )
            .service(
                web::scope("/trades")
                    .route("", web::post().to(trade_handler::record_trade))
            )
            .service(
                web::scope("/reports")
                    .route("/export", web::get().to(export_handler::export_report))
            ),
    );
}
