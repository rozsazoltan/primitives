# Pest PHP standalone example

Minimal Pest project pinned to `pestphp/pest` 5.5.0. It demonstrates:

- expectation chains, strict equality and subset assertions
- exception assertions with `throws()` and `toThrow()`
- a named shared dataset run once per case
- `beforeEach()` and `afterEach()` lifecycle hooks

This is not a Laravel feature or database example. It has no Laravel framework, database, HTTP, mock, browser, coverage or parallel test setup. It also does not cover architecture tests or type coverage; see the skill references for those topics.

## Verify without writing this package

```bash
./scripts/verify-examples.sh --vendor /path/to/preinstalled/vendor
```

The verifier copies `examples/` and the supplied `--vendor` directory into a fresh temporary project under `TMPDIR` (default `/tmp`) and runs Pest there. The vendor directory must contain `autoload.php` and executable `bin/pest`. It never runs Composer, never installs dependencies and never writes to this package. The copier refuses symlinks in `examples/` and a nested `vendor` directory.

Prepare dependencies only in isolated scratch outside the package, for example under `/tmp/opencode/<unique-name>`, with `COMPOSER_HOME` and Composer cache also under `/tmp/opencode`. Do not commit `vendor/` or cache files to this package.
