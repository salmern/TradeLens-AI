use sqlx::postgres::PgPoolOptions;
use sqlx::PgPool;
use crate::errors::AppError;

pub async fn init_pool(database_url: &str) -> Result<PgPool, AppError> {
    PgPoolOptions::new()
        .max_connections(5)
        .connect(database_url)
        .await
        .map_err(AppError::Database)
}
