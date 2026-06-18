use actix_web::{get, middleware::Logger, web, App, HttpResponse, HttpServer, Responder};
use backend::config::Settings;
use backend::database::init_pool;
use backend::repository::{AgentRepository, TradeRepository, RiskRepository, EvaluationRepository};
use backend::services::{AgentService, TradeService, MetricsService, RiskService, EvaluationService, ReplayService, ExportService};
use backend::routes;
use dotenvy::dotenv;
use env_logger::Env;
use log::info;
use std::sync::Arc;

#[get("/health")]
async fn health_check() -> impl Responder {
    HttpResponse::Ok().json(serde_json::json!({"status": "ok"}))
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    dotenv().ok();

    // Load configuration
    let settings = Settings::load().expect("Failed to load configuration");

    // Initialize logger
    env_logger::init_from_env(Env::default().default_filter_or(&settings.log_level));

    info!("Starting TradeLens AI Backend on port {}...", settings.server_port);

    // Initialize database pool
    let pool = init_pool(&settings.database_url)
        .await
        .expect("Failed to initialize database pool");

    // Initialize repositories
    let agent_repo = AgentRepository::new(pool.clone());
    let trade_repo = TradeRepository::new(pool.clone());
    let risk_repo = RiskRepository::new(pool.clone());
    let eval_repo = EvaluationRepository::new(pool.clone());

    // Initialize services
    let agent_service = Arc::new(AgentService::new(agent_repo));
    let risk_service = Arc::new(RiskService::new(risk_repo));
    let trade_service = Arc::new(TradeService::new(trade_repo.clone(), risk_service.clone()));
    let metrics_service = Arc::new(MetricsService::new(trade_repo.clone()));
    let eval_service = Arc::new(EvaluationService::new(eval_repo, trade_repo.clone()));
    let replay_service = Arc::new(ReplayService::new(trade_repo.clone()));
    let export_service = Arc::new(ExportService::new(trade_repo));

    HttpServer::new(move || {
        let cors = actix_cors::Cors::default()
            .allow_any_origin()
            .allow_any_method()
            .allow_any_header()
            .max_age(3600);

        App::new()
            .wrap(cors)
            .wrap(Logger::default())
            .app_data(web::Data::new(agent_service.clone()))
            .app_data(web::Data::new(trade_service.clone()))
            .app_data(web::Data::new(metrics_service.clone()))
            .app_data(web::Data::new(risk_service.clone()))
            .app_data(web::Data::new(eval_service.clone()))
            .app_data(web::Data::new(replay_service.clone()))
            .app_data(web::Data::new(export_service.clone()))
            .service(health_check)
            .configure(routes::config)
    })
    .bind(("127.0.0.1", settings.server_port))?
    .run()
    .await
}
