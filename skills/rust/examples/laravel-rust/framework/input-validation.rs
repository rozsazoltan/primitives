// Pinned Laravel Rust (beta) framework excerpt; not standalone-compilable. See README.md.
use laravel::prelude::*;

#[laravel::input]
#[validate(authenticated)]
pub struct NewPost {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(required)]
    pub body: String,
}
