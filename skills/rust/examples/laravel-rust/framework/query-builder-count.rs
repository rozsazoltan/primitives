// Pinned Laravel Rust (beta) framework excerpt; not standalone-compilable. See README.md.
use laravel::db;

// Inside an existing async handler with compatible error propagation:
let users: u64 = db::table("users").count().await?;
