# Pest quality, tooling and upgrades

Use this guide for architecture rules, type coverage, code coverage, mutation testing, parallel and browser checks, CI and Pest upgrades. For authoring read [authoring](authoring.md); for Laravel feature isolation read [Laravel integration](laravel.md).

## Architecture tests

Pest architecture tests assert structural rules across namespaces or classes.

```php
arch()
    ->expect('App')
    ->toUseStrictTypes()
    ->not->toUse(['die', 'dd', 'dump']);

arch()
    ->expect('App\Http')
    ->toOnlyBeUsedIn('App\Http');
```

- Common expectations include `toBeClasses()`, `toBeFinal()`, `toBeReadonly()`, `toExtend()`, `toImplement()`, `toUseStrictTypes()`, `toUseStrictEquality()`, `toOnlyUse()`, `toOnlyBeUsedIn()` and `not->toUse()`.
- Built-in presets include `php()`, `security()`, `laravel()`, `strict()` and `relaxed()`. Use `ignoring()` to document deliberate exceptions instead of widening the whole rule.
- Keep architecture tests aligned with team conventions and actual code. Do not add a new preset to a legacy codebase without recording the excluded paths or planned cleanup.
- Architecture rules do not prove runtime behavior, authorization or data correctness; keep behavior tests for those.

## Type coverage

The official type coverage plugin reports the percentage of code covered by type declarations. It does not require writing tests.

```bash
composer require pestphp/pest-plugin-type-coverage --dev
./vendor/bin/pest --type-coverage
./vendor/bin/pest --type-coverage --compact
./vendor/bin/pest --type-coverage --min=100
```

- Type coverage plugin metadata verified on 2026-12-23: `pestphp/pest-plugin-type-coverage` 5.1.2 requires PHP ^8.4 and Pest plugin ^5.0.0. Do not install without approval.
- Use `--compact` to list only files below 100% and `--min=N` to enforce a threshold in CI. JSON output is available with `--type-coverage-json=<file>`.
- Targeted suppressions use `@pest-ignore-type` annotations where a library or framework constraint prevents typing. Keep suppressions narrow and justified.
- Type coverage is static-type hygiene, not runtime test coverage.

## Code coverage

Code coverage requires XDebug 3.0+ or PCOV. With XDebug, set `XDEBUG_MODE=coverage`. Configure the source paths in `phpunit.xml` if the project does not already include them:

```xml
<source>
    <include>
        <directory suffix=".php">./app</directory>
    </include>
</source>
```

```bash
./vendor/bin/pest --coverage --min=90
./vendor/bin/pest --coverage --only-covered --min=90
./vendor/bin/pest --coverage --exactly=99.3
./vendor/bin/pest --coverage-clover build/coverage-clover.xml
```

- Format options include Clover, Cobertura, Crap4J, HTML, PHP serialized and XML reports. The docs also provide `--coverage-text=<file>`.
- Use `@codeCoverageIgnoreStart` and `@codeCoverageIgnoreEnd` only for code that truly cannot be exercised by tests.
- Coverage shows executed lines, not assertion quality. A high percentage can still miss wrong return values and authorization regressions. Combine coverage with meaningful assertions and mutation checks where risk justifies it.

## Mutation testing

Mutation testing mutates source code and reruns tests to see whether assertions catch the change. The Pest docs state it requires XDebug 3.0+ or PCOV.

```php
covers(TodoController::class); // or mutates(TodoController::class);

it('lists todos', function () {
    Todo::factory()->create(['name' => 'Buy milk']);

    $this->getJson('/todos')
        ->assertOk()
        ->assertJsonFragment(['name' => 'Buy milk']);
});
```

```bash
./vendor/bin/pest --mutate
./vendor/bin/pest --mutate --parallel
./vendor/bin/pest --mutate --min=40
./vendor/bin/pest --mutate --covered-only
./vendor/bin/pest --mutate --everything --parallel --covered-only
```

- `covers()` and `mutates()` focus mutation testing on referenced code; `covers()` also filters coverage reports.
- Use `--min=N` to enforce a score threshold, `--id=<id>` to rerun one mutation and `--bail` to stop early. Ignore individual mutations with `@pest-mutate-ignore` only with justification.
- Mutation testing is slower than coverage. Start with changed or high-risk code and a threshold based on the observed baseline; do not invent a 100% gate.
- An untested mutation often exposes weak assertions, such as asserting only `200` without checking that the response contains the changed value.

## Parallel execution

- Pest `--parallel` runs tests concurrently across CPU cores; `--processes=N` sets the worker count. Optimize with `--profile` when choosing what to parallelize.
- Tests must be order-independent, isolated and free of races on shared files, caches or databases. For Laravel database safety, use the parallel database setup and `ParallelTesting` hooks described in [Laravel integration](laravel.md).
- Parallel failures are often flaky shared state or database collisions. Fix isolation before adding retries or reducing workers.
- Pest parallel testing recommends WSL on Windows. Verify the project's CI runner and supported options before enabling it.

## Browser testing and Playwright

- Install `pestphp/pest-plugin-browser` and Playwright only with approval, following the official steps: `composer require pestphp/pest-plugin-browser --dev`, `npm install playwright@latest`, `npx playwright install`.
- Browser tests use `visit()` and fluent assertions such as `assertSee()`; `--debug` runs headed and pauses at failures. Add `tests/Browser/Screenshots` and `tests/Browser/Traces` to `.gitignore`.
- Use `--parallel` for larger browser suites when isolation is proven. Drive only critical journeys in browsers; keep API, authorization and validation tests in faster feature suites.
- CI must install Playwright browsers with dependencies, for example `npx playwright install --with-deps`, before running browser tests.
- Never send browser tests to production or staging with real credentials. Use a temporary test database and synthetic accounts.

## Continuous integration

- Run `./vendor/bin/pest --ci` in CI. The Pest CI guide uses a GitHub Actions workflow that sets up PHP 8.4, Composer v2, installs dependencies with `composer install --no-interaction --prefer-dist --optimize-autoloader` and runs Pest.
- Match the CI PHP version to the project constraint. Pest 5 requires PHP 8.4 or greater. Use the lockfile for reproducible installs.
- Configure a coverage driver (Xdebug or PCOV) only when coverage is part of the job. Add database services and migrations for database jobs, and the Playwright install step for browser jobs.
- Keep CI secrets in the CI secret store, scope them to test-only services and never print them in test output or artifacts.
- Separate fast unit/feature checks from slower coverage, mutation and browser checks when feedback time matters. Report which jobs actually ran and which were skipped.

## Upgrading Pest 4 to Pest 5

The official upgrade guide requires PHP 8.4.0 or greater and updating Pest-maintained dependencies to the next major version.

```diff
-    "pestphp/pest": "^4.0",
+    "pestphp/pest": "^5.0",
-    "pestphp/pest-plugin-laravel": "^4.0",
+    "pestphp/pest-plugin-laravel": "^5.0",
```

1. Confirm the application's PHP and Laravel versions support Pest 5 and compatible plugins before editing dependencies. Use `composer.lock` and package metadata as evidence.
2. Update `pestphp/pest` and all installed Pest-maintained plugins together, then update the lockfile through the project's normal Composer workflow. Do not mix Pest 4 and Pest 5 plugins.
3. Pest 5 is built on PHPUnit 13. Review the PHPUnit 13 changelog linked from the Pest upgrade guide and run the suite to find PHPUnit compatibility breaks.
4. Check package metadata after resolution. On 2026-12-23, `pestphp/pest` 5.5.0 requires PHP ^8.4 and `phpunit/phpunit` ^13.4.7; `pestphp/pest-plugin-laravel` 5.0.1 requires `laravel/framework` ^13.23.0 and `pestphp/pest` ^5.0.1.
5. If the project cannot meet the PHP or framework requirements, stop and report the constraint instead of forcing an upgrade or bypassing platform checks.
6. Run focused tests, the full suite, static analysis, coverage or mutation jobs as applicable, and report skipped checks.

## Verification limits

- The package's `scripts/verify-examples.sh` runs the standalone example tests only in a scratch copy using a caller-provided vendor directory. It does not install dependencies or prove a Laravel application's tests.
- Local or CI results prove only the tests, PHP version, database and services actually executed. Browser, parallel database, mutation, coverage and upgrade compatibility remain unverified unless those checks run.
- State the exact commands, exit codes, test counts and skipped checks when reporting Pest work.

See [sources](sources.md) for verified URLs, versions and access dates.
