# Laravel upgrade guide

Use when moving Laravel PHP, PHP runtime, Pest/PHPUnit, Larastan/PHPStan or a Laravel package between major or minor versions.

## 1. Establish the current state

Read `composer.json`, `composer.lock`, `.php-version`/platform config, CI files and `php artisan about`. Record:

- PHP version and required extensions.
- Laravel major/minor and first-party package versions.
- Test framework, static analysis level, queue/session/cache drivers.
- Deployment runtime (Octane, PHP-FPM, serverless) and asset pipeline.

Run the existing checks on the current branch before upgrading so new failures remain attributable:

```bash
composer validate --no-check-publish
php artisan test
./vendor/bin/pint --test
./vendor/bin/phpstan analyse
```

## 2. Read the upgrade path for each component

- Laravel: upgrade guide at https://laravel.com/php/docs/upgrade and release notes/changelog for every intermediate major version.
- PHP: manual migration guide for the target version; check extensions, deprecations and error-handling changes.
- Pest/PHPUnit: Pest docs and release notes; check PHPUnit config, test bootstrap and annotations-to-attributes changes.
- PHPStan/Larastan: release notes and upgrade guide; update both together when Larastan requires matching PHPStan.
- Third-party packages: check compatibility on Packagist/GitHub before raising constraints. Do not force-install an incompatible package in production.

## 3. Upgrade in a reviewable branch

1. Update one layer at a time where practical: PHP runtime/CI image, Laravel and first-party packages, test/static tooling, then optional packages.
2. Adjust `composer.json` constraints deliberately and run `composer update` for the intended packages; review `composer.lock` changes.
3. Resolve deprecations and API changes by searching the codebase, following the official guide, and replacing removed helpers/facades/contracts.
4. Update configuration, service providers, middleware, exception handling and route files when the skeleton changed. Compare against a fresh application of the target version when unsure; do not overwrite application logic with skeleton files.
5. Re-run focused tests after each layer, then the full suite, static analysis, formatting, route/config caching and a staging smoke test.
6. Check queue workers, scheduler, Octane and deployment scripts; restart or rebuild workers and clear old cached config/routes/views during deploy.

## 4. Compatibility and rollback

- For rolling deployments, keep migrations backward compatible (expand/contract) and avoid code that assumes the new schema before migration completes.
- Back up production data and verify restore before destructive migrations; never run `migrate:fresh` outside disposable local/test databases.
- Document rollback steps for both code and schema; if a migration is irreversible, write and test a compensating migration.
- Pin the new versions in CI and verify the supported matrix rather than relying on the developer laptop.

## 5. Upgrade checklist

- [ ] Current baseline tests pass and versions are recorded.
- [ ] Upgrade guide read for every skipped major version.
- [ ] Compare critical queries on identical fixtures: row counts, tenant isolation, pagination order, affected rows, execution plans and lock waits.
- [ ] Replay pending outbox work with the old and new worker versions. Verify that both understand existing payloads and preserve provider idempotency keys.
- [ ] PHP extensions and runtime match the target.
- [ ] Composer dependencies resolve without unapproved workarounds.
- [ ] Framework skeleton/config changes reviewed, not blindly copied.
- [ ] Deprecations removed and static analysis passes.
- [ ] Full tests, formatting and route/config cache checks pass.
- [ ] Queue/scheduler/Octane/deploy steps updated and smoke-tested.
- [ ] Rollback path documented.
