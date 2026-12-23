// Pinned Laravel Rust (beta) framework excerpt; not standalone-compilable. See README.md.
use laravel::prelude::*;

use crate::http::handlers::posts;

pub fn routes(route: &mut Router) {
    route.get("/posts", posts::index);
    route.get("/posts/{post}", posts::show);
    route.post("/posts", posts::store);
}
