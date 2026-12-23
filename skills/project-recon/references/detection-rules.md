# Detection rules and skill mapping

The scanner reports bounded static hints. A recommendation means the matching signal appeared in scanned input; it is not proof that the package uses that tool or that any command is safe to run.

## Signal to skill mapping

| Detected signal | Meaning | Recommendation |
| --- | --- | --- |
| `package.json` manifest or `javascript`/`typescript` language | JavaScript/TypeScript package metadata | `javascript-typescript` |
| `vue` dependency, `vue.config.*` filename or parsed `vue` framework signal | Vue project or library | `vue` |
| `laravel/framework` or `laravel/laravel` dependency, or `artisan` filename (`file:artisan`) | Laravel project hint | `laravel` |
| `Cargo.toml` manifest or `rust` language | Rust crate or workspace | `rust` |
| `vitest` dependency, Vitest config filename or test-script hint | Vitest project hint | `vitest` |
| `pestphp/pest` or `pestphp/pest-plugin-laravel` dependency, or composer test-script hint | Pest project hint | `pestphp` |
| Cargo manifest (`rust-builtin`) or `proptest` dependency | Rust test harness hint | `rust-testing` |
| Two or more runtime families, or two or more package records | Cross-package or cross-runtime coordination needed | `architecture-designer` |

The scanner never recommends `project-recon` itself. Jest, Playwright and PHPUnit are reported as test-runner signals; they have no standalone primitive recommendation here. A JavaScript/TypeScript package using Jest or Playwright still recommends `javascript-typescript`; a Laravel package using PHPUnit also recommends `laravel` when Laravel is detected. Verify the project's real test conventions before choosing test commands.

## Root package managers

Package managers come only from root lockfile filenames. Lockfile contents are never read.

| Root filename | Reported manager |
| --- | --- |
| `pnpm-lock.yaml` | `pnpm` |
| `package-lock.json` | `npm` |
| `yarn.lock` | `yarn` |
| `bun.lock` or `bun.lockb` | `bun` |
| `composer.lock` | `composer` |
| `Cargo.lock` | `cargo` |

Multiple root lockfiles are all reported. Resolve conflicts by checking workspace files, package-manager declarations or CI configuration; do not execute an install to find out. Nested lockfiles are not inspected.

## Workspace hints

- `package.json`: `workspaces` array, or `workspaces.packages` array.
- `pnpm-workspace.yaml`: top-level `packages` block sequence or flow array.
- `Cargo.toml`: `[workspace]` `members` array or top-level `workspace.members` dotted key.

Hints preserve declared patterns and are not expanded into a package membership graph. Each hint names its relative source path. Patterns are capped at 100 per declaration; exceeding the cap sets `limits.truncated` and adds a warning.

## Languages, frameworks and tooling

| Ecosystem | Rules |
| --- | --- |
| `package.json` | `javascript` always; add `typescript` from a `typescript` dependency or a `tsconfig*.json` filename |
| `composer.json` | `php` |
| `Cargo.toml` | `rust`; always adds `rust-builtin` test runner |
| Vue | `vue` dependency or `vue.config.(js|cjs|mjs|ts)` filename |
| Laravel | `laravel/framework` or `laravel/laravel` dependency, or an `artisan` filename |
| Vite | `vite` dependency and `vite.config.*` filename are reported as tooling signals only; Vite is not a framework recommendation |

Recognized node dependency names are exact: `vue`, `typescript`, `vite`, `vitest`, `jest`, `@playwright/test` and `playwright`. Property names inside manifests are not treated as dependencies. Node config filenames recognized by the scanner are `tsconfig*.json`, `vite.config.*`, `vitest.config.*`, `vitest.workspace.*`, `jest.config.*`, `playwright.config.*` and `vue.config.*` with the extensions shown in the output schema rules.

## Test-runner rules

| Runner ID | Detection hints |
| --- | --- |
| `vitest` | `vitest` dependency; `vitest.config.*` or `vitest.workspace.*` filename; matching package test-script value mentions `vitest` |
| `jest` | `jest` dependency; `jest.config.*` filename; matching package test-script value mentions `jest` |
| `playwright` | `@playwright/test` or `playwright` dependency; `playwright.config.*` filename; matching package test-script value mentions `playwright` |
| `pest` | `pestphp/pest` or `pestphp/pest-plugin-laravel` dependency; matching composer test-script value mentions `pest` |
| `phpunit` | `phpunit/phpunit` dependency; `phpunit.xml` or `phpunit.xml.dist` filename; matching composer test-script value mentions `phpunit` |
| `rust-builtin` | Any parsed `Cargo.toml` manifest, including a workspace-only manifest |
| `proptest` | Dependency key `proptest` in Cargo dependency sections, or a Cargo dependency value with `package = "proptest"` |

A package test-script name must match `test`, `tests`, `e2e` or `spec` at the start, optionally followed by `:`, `.`, `_` or `-`. Only matching script names enter `testScripts`; script values are read only to infer runner hints, and the output stores evidence such as `script-hint:vitest` and `test-script:test:unit` without the command string. Package scripts contribute only node runner hints; composer scripts contribute only PHP runner hints. Other scripts are not inspected.

Cargo dependency detection covers `[dependencies]`, `[dev-dependencies]`, `[build-dependencies]`, `[workspace.dependencies]`, target dependency tables and their subtable forms. `proptest` is the only Cargo dependency name mapped to a runner hint.

## Precedence and verification

When the static map conflicts with project evidence, trust the project evidence:

1. Actual workspace declarations and direct manifest declarations for the selected package.
2. Config filename existence and selected config content opened deliberately by the operator (the script never reads config content).
3. Test-script text hints, which are weaker and can be wrapped or conditional.
4. Static map recommendations and inferred defaults.

A root lockfile filename is evidence of package-manager intent, but multiple lockfiles are ambiguous. Re-check the target project's manifests and config files, then re-run the scanner if files changed. Do not open `.env*`, credential/key files, lockfile contents, source files or unrelated text to resolve a hint; inspect only the relevant manifest fields and config files. Do not run project commands or installs to verify.

## False positives and false negatives

- Dependencies may be optional, dev-only, transitive or wrapper packages. A `vue` dependency can belong to a library or plugin rather than an app.
- `artisan` is a filename hint; a non-Laravel repository could contain that name. Confirm with `composer.json` and config before routing to `laravel`.
- `vite.config.*` does not prove a framework; only Vue/Laravel are framework recommendations. `vue.config.*` alone is a filename hint.
- Test scripts may call wrappers, generated commands, shell variables or conditional `artisan test`; the scanner does not resolve those. `artisan test` is not mapped to Pest or PHPUnit because either runner can be behind it.
- `playwright` may be used as a library without `@playwright/test`; `jest.config.*` or a script mention may be stale. Inspect the manifest and config.
- TypeScript can exist without a `typescript` dependency or `tsconfig*.json`, and a project may list TypeScript while shipping mostly JavaScript.
- Cargo's built-in runner is reported for every Cargo manifest, including an empty workspace; no test files are inspected. Renamed Cargo dependencies are detected only when a dependency table value includes `package = "proptest"`; unusual renames or custom harnesses can be missed.
- Workspace patterns are not expanded, so a package outside scan bounds or excluded by a pattern may still be part of the monorepo. Hidden directories, noise directories, symlinks, depth limits, entry limits, manifest limits, oversized manifests and malformed manifests can all omit packages. Check warnings and `limits.truncated`.
- Root-only package-manager detection misses nested lockfiles. Malformed JSON/TOML and oversized files are skipped with warnings instead of crashing.
- Packages with multiple manifests in one directory appear as separate records on the same relative path.

## Multi-runtime and architecture routing

Runtime families collapse `javascript` and `typescript` into `javascript`; `php` and `rust` are separate families. `architecture-designer` is recommended when there are at least two runtime families or at least two package records, including a root workspace record plus a child package. Confirm real boundaries such as API contracts, shared types, build/deploy ownership and data ownership before designing; the scanner does not analyze source code.

## Bounds and skipped paths

The scanner skips symlinks internally with `lstat` and counts them in `limits.symlinksSkipped`; only an explicitly resolved root symlink is allowed. Hidden directories and noise directories (`.git`, `.next`, `.nuxt`, `.turbo`, `.venv`, `node_modules`, `vendor`, `target`, `dist`, `build`, `coverage`, `cache`, `out`, `output`, `outputs`, `tmp`, `temp`) are not descended. Root depth is 0; directories up to `--max-depth` are scanned. Encountering deeper non-noise directories sets `limits.truncated` and adds a warning. See [output-schema.md](output-schema.md) for field definitions.
