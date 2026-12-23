// Pinned Laravel Rust (beta) framework excerpt; not standalone-compilable. See README.md.
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_application_returns_a_successful_response(app: Application) {
    app.get("/").await.assert_ok();
}
