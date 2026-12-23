# Laravel verified sources

For public resources and cache policy: [OpenAPI 3.1.1](https://spec.openapis.org/oas/v3.1.1.html), [HTTP preconditions](https://www.rfc-editor.org/rfc/rfc9110.html#section-13) and [HTTP caching](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2.2).

Research snapshot: 2026-12-22. Match API details to the installed framework and database driver. Use Packagist metadata for versions and the workload's execution plan for performance claims.

## User-supplied entry points

- Rust for Laravel: https://laravel.com/rust/docs/installation
- Laravel docs landing: https://laravel.com/docs (links PHP, Rust, Go, Inertia and Laravel Cloud; PHP docs live under `/php/docs`)

## Official Laravel PHP 13.x docs

- Installation: https://laravel.com/php/docs/installation
- Directory structure: https://laravel.com/php/docs/structure
- Request lifecycle: https://laravel.com/php/docs/lifecycle
- Service container: https://laravel.com/php/docs/container
- Service providers: https://laravel.com/php/docs/providers
- Facades: https://laravel.com/php/docs/facades
- Configuration: https://laravel.com/php/docs/configuration
- Routing: https://laravel.com/php/docs/routing
- Controllers: https://laravel.com/php/docs/controllers
- Requests: https://laravel.com/php/docs/requests
- Validation: https://laravel.com/php/docs/validation
- View and Blade: https://laravel.com/php/docs/views and https://laravel.com/php/docs/blade
- Middleware: https://laravel.com/php/docs/middleware
- Query builder, bindings, joins, aggregates and keyset traversal: https://laravel.com/php/docs/queries
- Migrations: https://laravel.com/php/docs/migrations
- Database and transactions: https://laravel.com/php/docs/database
- Queues: https://laravel.com/php/docs/queues
- Events: https://laravel.com/php/docs/events
- Scheduling: https://laravel.com/php/docs/scheduling
- Cache: https://laravel.com/php/docs/cache
- CSRF protection: https://laravel.com/php/docs/csrf
- Authorization: https://laravel.com/php/docs/authorization
- Authentication: https://laravel.com/php/docs/authentication
- HTTP client: https://laravel.com/php/docs/http-client
- Processes: https://laravel.com/php/docs/processes
- Testing: https://laravel.com/php/docs/testing
- Octane: https://laravel.com/php/docs/octane
- Deployment: https://laravel.com/php/docs/deployment
- Pint: https://laravel.com/php/docs/pint
- Packages: https://laravel.com/php/docs/packages
- Upgrade guide: https://laravel.com/php/docs/upgrade

## SQL and PostgreSQL references

- Aggregation tutorial: https://www.postgresql.org/docs/current/tutorial-agg.html
- Aggregate functions: https://www.postgresql.org/docs/current/functions-aggregate.html
- Date/time types: https://www.postgresql.org/docs/current/datatype-datetime.html

## PHP and testing ecosystem

- PHP manual: https://www.php.net/manual/en/
- PER Coding Style 3.1: https://www.php-fig.org/per/coding-style/
- Composer documentation: https://getcomposer.org/doc/
- PHP: The Right Way: https://phptherightway.com/
- PHPStan getting started: https://phpstan.org/user-guide/getting-started
- Larastan repository: https://github.com/larastan/larastan
- Pest documentation: https://pestphp.com/docs/
- Pest architecture testing: https://pestphp.com/docs/arch-testing
- Pest type coverage: https://pestphp.com/docs/type-coverage
- Pest mutation testing: https://pestphp.com/docs/mutation-testing
- Pest PHPStan plugin: https://pestphp.com/docs/phpstan
- Spatie guidelines: https://spatie.be/guidelines ; Laravel: https://spatie.be/guidelines/laravel ; secure coding: https://spatie.be/guidelines/secure-coding

## Practitioner sources

- Brent Roose, Stitcher.io, January 19 and 28, 2026: [Processing 11 million rows in minutes instead of hours](https://stitcher.io/blog/processing-11-million-rows) and [Once again processing 11 million rows, now in seconds](https://stitcher.io/blog/11-million-rows-in-seconds). Measured Tempest replay experiments, not Laravel benchmarks. Apply the comparison in [SQL and data](sql-and-data.md).
- AWS Prescriptive Guidance, [transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html): dual-write failures and duplicate delivery.

- Taylor Otwell, "A letter to the Laravel community" (2026-12-01): https://laravel.com/blog/a-letter-to-the-laravel-community
- Taylor Otwell, "Introducing Laravel Rust" (2026-12-01): https://laravel.com/blog/introducing-laravel-for-rust
- The Laravel Podcast, "Laravel Beyond PHP: Taylor Otwell on Laravel Rust and more": https://laravelpodcast.com/episodes/laravel-beyond-php-taylor-otwell-on-laravel-rust-and-more
- Nuno Maduro, "What Is a Software Factory?": https://nunomaduro.com/posts/what-is-a-software-factory
- Nuno Maduro, "Everything New in PHP 8.6": https://nunomaduro.com/posts/everything-new-in-php-8-6
- Laravel blog index: https://laravel.com/blog ; Laravel News: https://laravel-news.com/

## Observed version baseline

Packagist metadata on 2026-12-22 reported `laravel/framework` 13.49.0, Pest 5.5.0, PHPStan 2.4.1 and Larastan 3.16.0. PHP 8.5.12 was installed in the working environment. Treat these as a dated baseline: inspect the target project before giving upgrade or syntax advice.

## Archive note

The repository's archived Stack Overflow cases under `sources/stackoverflow/rozsazoltan/` are user-contributed examples and symptoms, not official Laravel documentation. See [cases.md](cases.md) for filtered lookup rows and archive lookup instructions.
