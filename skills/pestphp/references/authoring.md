# Pest authoring, expectations, datasets and hooks

Use this guide for PHP test authoring and suite configuration. For Laravel HTTP, database and fake boundaries read [Laravel integration](laravel.md). For architecture, coverage and tooling read [quality and tooling](quality-and-tooling.md).

## Inspect before editing

- Check `composer.json`, `composer.lock`, `phpunit.xml`, `tests/Pest.php` and nearby tests before choosing APIs or conventions.
- Pest runs on PHPUnit. Pest 5.5.0 requires PHP ^8.4 and `phpunit/phpunit` ^13.4.7 according to package metadata verified on 2026-12-23. Confirm the installed versions from the lockfile or local `./vendor/bin/pest --version`.
- Place tests in the project's existing suites and naming style. Use `tests/Unit` for isolated logic and `tests/Feature` for framework or HTTP behavior when the project follows Laravel defaults.
- Keep credentials, production data and sensitive fixtures out of tests, datasets, snapshots and failure output. Generate synthetic data locally.

## Write clear tests

Use `test()` or `it()` for individual behaviors and `describe()` to group related tests. Test names should state the expected behavior and condition.

```php
test('normalizes whitespace in a slug', function () {
    expect(slug('  Pest PHP  '))->toBe('pest-php');
});

it('rejects a non-positive quantity', function () {
    expect(fn () => Quantity::fromInt(0))->toThrow(InvalidArgumentException::class);
});
```

- Keep one main behavior per test with a small number of meaningful assertions. Add separate tests for denial, validation and boundary cases.
- Prefer deterministic inputs. Inject clocks, random generators and IDs instead of sleeping or relying on wall time.
- Do not test implementation details or private methods when a public behavior gives the same coverage.
- Keep existing test conventions and helper names unless the task asks for a refactor.

## Expectation API

Start an assertion with `expect($value)` and chain expectation methods. Use `not` to invert the next expectation.

```php
expect($payload)
    ->toBeArray()
    ->toHaveKey('email')
    ->toMatchArray(['email' => 'user@example.com']);

expect($names)
    ->toHaveCount(2)
    ->toContain('Taylor')
    ->not->toContain('Nuno');
```

Use the right equality expectation:

- `toBe()` requires the same type and value; for objects it requires the same instance.
- `toEqual()` requires the same value but allows different types, such as `'1'` and `1`, and equal distinct objects.
- `toEqualCanonicalizing()` ignores element order. `toEqualWithDelta()` checks numeric tolerance.
- `toMatchArray()` checks an array subset. `toMatchObject()` checks object properties.
- `toContain()` checks membership; `toHaveCount()` checks countable size; `toHaveLength()` checks string or iterable length.
- `toBeInstanceOf()`, `toBeNull()`, `toBeTrue()`, `toBeFalse()`, `toBeJson()`, `toMatch()`, `toStartWith()` and `toEndWith()` cover common scalar and object checks.

Use descriptive assertions that prove the behavior. Weak assertions such as only asserting status 200 can miss wrong return values, leaked fields or missing state changes.

### Custom expectations

For a repeated domain assertion, extend the expectation API in a helper, `tests/Pest.php` or `tests/Expectations.php` instead of duplicating multi-step checks:

```php
expect()->extend('toBeWithinRange', function (int $min, int $max) {
    return $this->toBeGreaterThanOrEqual($min)->toBeLessThanOrEqual($max);
});

test('accepts a page size within range', function () {
    expect(50)->toBeWithinRange(1, 100);
});
```

Keep custom expectations small, deterministic and named for the domain rule they prove.

## Exceptions and failures

Use `throws()` on a test or `toThrow()` on an expectation to verify exception types and messages.

```php
it('throws for an unknown status', function () {
    Transition::from('draft')->to('unknown');
})->throws(InvalidArgumentException::class, 'Unknown status.');

it('reports an unknown status through the expectation API', function () {
    expect(fn () => Transition::from('draft')->to('unknown'))
        ->toThrow(InvalidArgumentException::class, 'Unknown status.');
});
```

- `throwsIf()` and `throwsUnless()` assert exceptions conditionally.
- `throwsNoExceptions()` proves a path completes without throwing.
- Use `fail()` for an explicit failure after an unreachable branch or setup assumption.
- Assert the specific exception class, and message only when the contract includes it.

## Datasets

Use datasets to run one test against several labeled cases. Named keys appear in failure output.

```php
dataset('slug cases', [
    'trims whitespace' => ['  Pest PHP  ', 'pest-php'],
    'lowercases text' => ['Laravel', 'laravel'],
]);

it('normalizes a slug', function (string $input, string $expected) {
    expect(slug($input))->toBe($expected);
})->with('slug cases');
```

- Inline datasets may be arrays of arguments or named cases. Associative arrays match test closure parameter names regardless of order.
- Shared datasets live in `tests/Datasets` or a test file and are reused by name with `->with('name')`.
- Closures and generators can produce cases. Type the test closure parameters when using closures in datasets.
- Bound datasets (closures inside a dataset) are resolved after `beforeEach()`, which is useful when rows need a prepared database or test case.
- You may combine datasets with `describe()` and scope shared datasets. Keep datasets readable; split huge matrices into separate focused tests.
- Do not put secrets or production values in datasets.

## Hooks and lifecycle

Pest runs hooks around tests and files:

- `beforeEach()` runs before each test in the current file or scope. `afterEach()` runs after each test.
- `beforeAll()` runs once before the file's tests; `afterAll()` runs once after. The test case `$this` is not available in `beforeAll()` or `afterAll()`.
- A per-test `->after()` callback performs cleanup specific to that test.
- Hooks placed inside `describe()` apply only to that block and nested blocks.

```php
beforeEach(function () {
    $this->repository = new InMemoryRepository();
});

afterEach(function () {
    $this->repository->clear();
});

describe('cart totals', function () {
    beforeEach(function () {
        $this->cart = $this->repository->createCart();
    });

    it('starts empty', function () {
        expect($this->cart->items())->toBeEmpty();
    });
});
```

- Use hooks for setup and cleanup, not hidden assertions or large shared mutable state.
- Build state per test so tests can run alone or in any order.
- Hooks defined in `tests/Pest.php` run before test-file hooks of the same type.

## Configure the suite in Pest.php

`tests/Pest.php` configures base test cases, traits, groups and file scopes. Match the existing project configuration before adding new wiring.

```php
pest()
    ->extend(Tests\TestCase::class)
    ->use(Illuminate\Foundation\Testing\RefreshDatabase::class)
    ->in('Feature');
```

- Use `->in()` with directories or glob patterns to apply configuration only where needed.
- Use `pest()->beforeEach()`, `beforeAll()`, `afterEach()` and `afterAll()` in `Pest.php` for suite-wide lifecycle work. Keep it minimal and safe for every included file.
- Laravel-specific trait choices and isolation trade-offs are covered in [Laravel integration](laravel.md).

## Verification

1. Run the focused test file or filter first, for example `./vendor/bin/pest tests/Unit/SlugTest.php` or `./vendor/bin/pest --filter=slug`.
2. Run the impacted suite, then the formatter and static analysis configured by the project.
3. Report the commands, exit status and anything skipped. A passing focused test does not prove untouched suites or integration behavior.

See [sources](sources.md) for verified Pest documentation URLs and versions.
