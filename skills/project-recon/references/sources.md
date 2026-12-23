# Verified sources

Access date: 2026-12-23. Links below are official HTTPS documentation and were fetched while building this skill; all returned HTTP 200 after redirects. Treat them as contract references, not as installed versions in a target project. The scanner itself never fetches the network or reads lockfile contents.

## Workspaces, manifests and package managers

- npm workspaces: https://docs.npmjs.com/cli/v11/using-npm/workspaces
- npm `package.json` contract: https://docs.npmjs.com/cli/v11/configuring-npm/package-json
- npm `package-lock.json` contract: https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json
- pnpm workspaces: https://pnpm.io/workspaces
- pnpm `package.json` contract: https://pnpm.io/package_json
- pnpm lockfile: https://pnpm.io/lockfile
- Yarn workspaces: https://yarnpkg.com/features/workspaces
- Yarn manifest: https://yarnpkg.com/configuration/manifest
- Bun workspaces: https://bun.com/docs/install/workspaces
- Bun lockfile: https://bun.com/docs/install/lockfile
- Composer schema: https://getcomposer.org/doc/04-schema.md
- Composer scripts: https://getcomposer.org/doc/articles/scripts.md
- Composer lockfile: https://getcomposer.org/doc/01-basic-usage.md#composer-lock-the-lock-file
- Cargo workspaces: https://doc.rust-lang.org/cargo/reference/workspaces.html
- Cargo manifest: https://doc.rust-lang.org/cargo/reference/manifest.html
- Cargo lockfile: https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html

## Frameworks, languages and test runners

- Vue guide: https://vuejs.org/guide/introduction.html
- Laravel installation and structure: https://laravel.com/php/docs/installation
- TypeScript `tsconfig` reference: https://www.typescriptlang.org/tsconfig/
- Vitest configuration: https://vitest.dev/config/
- Jest configuration: https://jestjs.io/docs/configuration
- Playwright test configuration: https://playwright.dev/docs/test-configuration
- Pest documentation: https://pestphp.com/docs/
- PHPUnit documentation: https://phpunit.de/documentation.html
- PHPUnit manual: https://docs.phpunit.de/
- Cargo test command: https://doc.rust-lang.org/cargo/commands/cargo-test.html
- proptest documentation: https://docs.rs/proptest/latest/proptest/

## Scope notes

- Detection is filename- and field-based; lockfile filenames only establish package-manager hints and never replace project manifests.
- Framework and runner contracts above describe expected files and declarations; inspect the target project's actual manifests and configs before relying on a static map.
- No Stack Overflow links are used in this reference.
