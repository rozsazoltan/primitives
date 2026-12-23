# Output schema and safety contract

`schemaVersion` is `1`. JSON output is stable and deterministic: arrays are sorted with code-point order, object keys are emitted in a fixed order, and no absolute paths are printed. Markdown renders the same information as a human-readable summary.

## Top-level JSON

```json
{
  "schemaVersion": 1,
  "repository": {
    "root": ".",
    "name": "sanitized-root-name",
    "packageManagers": [{ "name": "pnpm", "evidence": "pnpm-lock.yaml" }],
    "workspaces": [{ "source": "pnpm-workspace.yaml", "patterns": ["packages/*"] }],
    "languages": ["javascript", "typescript"]
  },
  "packages": [],
  "recommendations": [],
  "warnings": [],
  "limits": {
    "maxDepth": 4,
    "directoriesScanned": 1,
    "entriesScanned": 1,
    "truncated": false,
    "symlinksSkipped": 0
  }
}
```

- `repository.root` is always `.`. `repository.name` is a sanitized basename, not a full path.
- `repository.packageManagers` contains `{ name, evidence }` objects from root lockfile filenames only, sorted by name then evidence. Evidence is the filename, never contents.
- `repository.workspaces` contains `{ source, patterns }` hints sorted by source. `source` is relative to the scanned root.
- `repository.languages` is the sorted union of package languages: `javascript`, `typescript`, `php`, `rust`.

## Package records

`packages` is sorted by `path`, `kind`, `manifest` then `name`. Each record has:

| Field | Type | Notes |
| --- | --- | --- |
| `path` | string | Relative directory, `.` for root |
| `name` | string | Manifest name, or sanitized directory basename fallback |
| `kind` | string | `node-package`, `node-workspace`, `composer-package`, `cargo-crate` or `cargo-workspace` |
| `manifest` | string | `package.json`, `composer.json` or `Cargo.toml` |
| `languages` | string[] | Sorted unique language IDs |
| `frameworks` | string[] | Sorted unique IDs: `vue`, `laravel` |
| `testRunners` | string[] | Sorted unique IDs: `vitest`, `jest`, `playwright`, `pest`, `phpunit`, `rust-builtin`, `proptest` |
| `testScripts` | string[] | Sorted unique safe test-script names only |
| `signals` | string[] | Sorted unique evidence labels; no raw command values |

`node-workspace` means a `package.json` declares workspaces or sits beside `pnpm-workspace.yaml`. `cargo-workspace` is a `Cargo.toml` without a parsed `[package] name`. A directory with both `package.json` and `composer.json` produces two records.

## Signal labels

Signals use fixed prefixes and contain only whitelisted names or runner IDs:

- `manifest:package.json`, `manifest:composer.json`, `manifest:Cargo.toml`
- `dependency:<known name>` such as `dependency:vue`, `dependency:typescript`, `dependency:vitest`, `dependency:laravel/framework`, `dependency:proptest`
- `config:<filename>` for recognized config filenames
- `file:artisan` for the filename-only Laravel hint
- `test-script:<safe script name>` for matching test-script keys
- `script-hint:<runner>` when a matching test-script value mentions a runner

Config filename families recognized by the scanner:

- `tsconfig.json` and `tsconfig.<name>.json` where `<name>` uses letters, digits, `_` or `-`
- `vite.config.{js,mjs,cjs,ts,mts,cts}`
- `vitest.{config,workspace}.{js,mjs,cjs,ts,mts,cts}`
- `jest.config.{js,mjs,cjs,ts,mts,cts,json}`
- `playwright.config.{js,mjs,cjs,ts,mts,cts}`
- `vue.config.{js,mjs,cjs,ts}`
- `phpunit.xml`, `phpunit.xml.dist`
- `artisan`

Config filenames are checked for existence only; config contents are not read.

## Recommendations and warnings

Each recommendation is `{ "skill": string, "reasons": string[], "affectedPackages": string[] }`. Recommendations are sorted by `skill`; reasons and affected package paths are sorted and unique. Skills come only from `javascript-typescript`, `vue`, `laravel`, `rust`, `vitest`, `pestphp`, `rust-testing` and `architecture-designer`. `project-recon` is never recommended.

`warnings` is a sorted array of safe strings describing malformed or oversized manifests, skipped unreadable entries/directories, and bound limits. Warnings never include raw manifest values, script commands, lockfile contents or absolute paths.

## Limits and truncation

- `maxDepth`: validated integer from 1 to 8; default 4. Root depth is 0.
- `directoriesScanned`: directories entered and scanned, including root.
- `entriesScanned`: directory entries inspected with `lstat`, including skipped noise, hidden entries and symlinks.
- `symlinksSkipped`: internal symlinks skipped without following.
- `truncated`: `true` when a depth, entry, manifest, manifest-byte or workspace-pattern bound prevented complete output.

Hard bounds are 10,000 entries, 250 manifest/config candidates and 256 KiB per parsed file. `pnpm-workspace.yaml` counts as a parsed workspace manifest; lockfiles are never opened. Workspace patterns are capped at 100 per declaration. Hidden directories and noise directories are skipped, and hidden files are never opened.

## Markdown and CLI contract

Markdown summarizes repository layout hints, packages with language/framework/runner/script/signal lines, recommendations with affected packages, warnings and limits. Printed labels replace control characters with spaces, replace backticks with apostrophes and collapse whitespace; Markdown code spans are added only after sanitization.

CLI: `node scripts/map-monorepo.mjs [--root <dir>] [--json] [--max-depth N] [--help]`. Exit `0` for help or a normal map, `2` for invalid arguments or a missing/non-directory root. Default root is the current working directory; default output is Markdown.
