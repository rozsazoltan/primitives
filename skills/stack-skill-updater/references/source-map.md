# Source map for stack skill refreshes

This is a dated starting map, not a fixed bibliography. Follow the target's own `references/sources.md` for its verified canonical list, then re-check each entry against current upstream pages and release notes before repeating a claim. Prefer a specific chapter, section or release over a landing page.

## Security across targets

- For PHP/Rust APIs and JS/Vue consumers, check the project's [OpenAPI](https://spec.openapis.org/oas/v3.1.1.html) version, [HTTP preconditions](https://www.rfc-editor.org/rfc/rfc9110.html#section-13), [HTTP caching](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2.2) and [browser storage limits](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria).
- For web controls, select relevant [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) requirements and [authorization checks](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). Verify the target framework's actual enforcement point.
- For dependencies and release practices, consult [NIST SSDF](https://csrc.nist.gov/Projects/ssdf). For tool-using agents, review [OWASP prompt injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html). Neither source certifies a package.

## Laravel

**Official contracts**

- Laravel PHP docs: https://laravel.com/php/docs — start from the task's topic, for example queries, database, queues, testing and upgrade.
- Query builder: https://laravel.com/php/docs/queries ; database and transactions: https://laravel.com/php/docs/database ; queues: https://laravel.com/php/docs/queues ; testing: https://laravel.com/php/docs/testing ; upgrade: https://laravel.com/php/docs/upgrade .
- PHP manual: https://www.php.net/manual/en/ ; Composer: https://getcomposer.org/doc/ ; Pest: https://pestphp.com/docs/ .
- SQL contracts when the example touches aggregates, constraints or ordering: https://www.postgresql.org/docs/current/tutorial-agg.html , https://www.postgresql.org/docs/current/functions-aggregate.html , https://www.postgresql.org/docs/current/datatype-datetime.html and https://www.postgresql.org/docs/current/ddl-constraints.html .
- Laravel Rust (beta) when PHP guidance affects that integration: https://laravel.com/rust/docs and https://laravel.com/rust/docs/installation .

**Practitioner guidance**

- Taylor Otwell's announcements and Laravel Blog: https://laravel.com/blog/ — distinguish product direction from stable APIs.
- Nuno Maduro: https://nunomaduro.com/posts/what-is-a-software-factory and https://nunomaduro.com/posts/everything-new-in-php-8-6 ; Pest docs at https://pestphp.com/docs/ .
- Brent Roose, Stitcher.io: https://stitcher.io/blog/processing-11-million-rows and https://stitcher.io/blog/11-million-rows-in-seconds — measured replay experiments, not universal SQL benchmarks.

**Check before changing:** package and PHP version metadata on Packagist; Laravel docs path (`/php/docs`); migration and HTTP behavior in the current release; whether a model, query builder or raw projection is actually appropriate. Do not carry model-heavy examples over from older guides when a set-based query and explicit projection fit the measured problem.

## Vue

**Official contracts**

- Vue guide and API: https://vuejs.org/guide/introduction.html and https://vuejs.org/api/reactivity-core.html .
- Vue Router: https://router.vuejs.org/ ; essentials including dynamic matching, named routes and programmatic navigation.
- Pinia: https://pinia.vuejs.org/ ; VueUse guide and guidelines: https://vueuse.org/ and https://vueuse.org/guidelines .
- Vite: https://vite.dev/guide/ and https://vite.dev/config/ ; Vitest: https://vitest.dev/guide/ and https://vitest.dev/guide/environment.html .
- Registry metadata for Vue, Router, Pinia, VueUse, Vite, Vitest, Vue Test Utils and `vue-tsc` must be checked together, including Node range and peer constraints.

**Practitioner guidance**

- Evan You and Vue Point posts: https://evanyou.me/ and https://blog.vuejs.org/posts/vue-3-5 — verify feature version and current API after a release.
- Anthony Fu: https://antfu.me/posts/composable-vue-vueday-2021 , https://antfu.me/posts/categorize-deps , https://antfu.me/posts/async-sync-in-between and https://antfu.me/posts/epoch-semver .
- Eduardo San Martin Morote: https://masteringpinia.com/blog/top-5-mistakes-to-avoid-when-using-pinia — store state, lifecycle and URL ownership considerations.

**Check before changing:** Vue 2 end-of-life; feature deployment version (for example watch handle methods); reactive vs plain values in computed dependencies; stale async responses and cleanup; route params versus transient payload; Pinia/VueUse peer compatibility. Verify SSR and browser behavior separately from a Node typecheck.

## Rust

**Official contracts**

- The Rust Book: https://doc.rust-lang.org/book/ ; Reference: https://doc.rust-lang.org/reference/ ; standard library: https://doc.rust-lang.org/std/ .
- Cargo: https://doc.rust-lang.org/cargo/ and design principles https://doc.crates.io/contrib/design.html ; Clippy: https://doc.rust-lang.org/clippy/ ; RustSec: https://rustsec.org/ .
- Rust API Guidelines: https://rust-lang.github.io/api-guidelines/ ; Async Book: https://rust-lang.github.io/async-book/ .
- Tokio: https://docs.rs/tokio/latest/tokio/ ; task semantics at https://docs.rs/tokio/latest/tokio/task/struct.JoinHandle.html , https://docs.rs/tokio/latest/tokio/task/struct.JoinSet.html and https://docs.rs/tokio/latest/tokio/task/fn.spawn_blocking.html .
- Laravel Rust beta: https://laravel.com/rust/docs/installation and its version-matched upgrade guide.

**Named practitioners**

- Mara Bos — concurrency, atomics: https://mara.nl/atomics/atomics.html and https://blog.m-ou.se/ .
- Nicholas Nethercote — performance and profiling: https://nnethercote.github.io/perf-book/profiling.html .
- Andrew Gallant (BurntSushi) — benchmarks, ripgrep and algorithms: https://burntsushi.net/ripgrep/ .
- Niko Matsakis — ownership, borrow checking and language design: https://smallcultfollowing.com/babysteps/ ; https://smallcultfollowing.com/babysteps/blog/2024/06/02/the-borrow-checker-within/ .
- Yosh Wuyts — async and cancellation: https://blog.yoshuawuyts.com/async-cancellation-1/ .
- Alex Kladov (matklad) — parser design and Rust tooling: https://matklad.github.io/2020/04/13/simple-but-powerful-pratt-parsing.html .
- Jon Gjengset — idiomatic Rust and API design: https://rust-for-rustaceans.com/ .

**Check before changing:** toolchain MSRV and edition; standard-library code vs runtime-specific Tokio code; cancellation versus dropping a handle; blocking work on an async executor; feature unification and dependency scope; example compilation on the stated edition. Never claim Tokio or Cargo behavior from a older guide without checking the corresponding current docs.

## JavaScript and TypeScript

**Official contracts**

- Node.js: https://nodejs.org/api/ ; packages: https://nodejs.org/api/packages.html ; ESM: https://nodejs.org/api/esm.html ; TypeScript support: https://nodejs.org/api/typescript.html .
- MDN JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide ; TypeScript releases and handbook: https://devblogs.microsoft.com/typescript/ and https://www.typescriptlang.org/docs/ .
- ESLint flat config: https://eslint.org/docs/latest/use/configure/configuration-files ; typescript-eslint typed linting: https://typescript-eslint.io/getting-started/typed-linting ; Prettier: https://prettier.io/docs/options .
- Vite: https://vite.dev/config/ ; Vitest environment and tests: https://vitest.dev/guide/ and https://vitest.dev/guide/environment.html .
- Check package manifests and registries for TypeScript, ESLint, typescript-eslint, Prettier, Vitest, Vite and Node engine ranges as one intersection.

**Practitioner guidance**

- Anthony Fu: https://antfu.me/posts/categorize-deps , https://antfu.me/posts/async-sync-in-between , https://antfu.me/posts/move-on-to-esm-only , https://antfu.me/posts/epoch-semver .
- Matt Pocock: https://www.totaltypescript.com/should-you-declare-return-types , https://www.totaltypescript.com/why-i-dont-like-typescript-enums , https://www.totaltypescript.com/how-to-create-an-npm-package .
- Marius Schulz: https://mariusschulz.com/ — assertions, narrowing and literal types.
- Josh Goldberg: https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-1-architecture/ — linter architecture and developer experience.
- Addy Osmani: https://addyosmani.com/blog/brownfield-agentic-engineering/ and https://addyosmani.com/blog/agentic-code-quality/ .
- Jake Archibald: https://jakearchibald.com/ — web platform and browser behavior.

**Check before changing:** TypeScript 7 vs the peer range of the chosen typescript-eslint release; Node major versus ESLint/Vitest engines; ESM/CJS loader boundaries; exact optional property and runtime validation differences; Vitest project configuration; default strictness; generated output/whether formatting scripts include build artifacts. Test on the stated Node runtime only; do not extrapolate to other majors without running them.

## Vitest

**Official and platform references**

- Vitest guide, config, CLI, projects, browser mode, coverage, snapshots, mocking, `vi` API and migration: https://vitest.dev/guide/ , https://vitest.dev/config/ , https://vitest.dev/guide/cli.html , https://vitest.dev/guide/projects , https://vitest.dev/guide/browser/ , https://vitest.dev/guide/coverage , https://vitest.dev/guide/snapshot , https://vitest.dev/guide/mocking , https://vitest.dev/api/vi , https://vitest.dev/guide/migration .
- Vue Test Utils: https://test-utils.vuejs.org/guide/ ; Vue testing guide: https://vuejs.org/guide/scaling-up/testing.html .
- Resolve Vitest, Vite, Node, Vue, jsdom and browser provider versions and peer ranges from released package metadata and release notes dated to the refresh; do not infer compatibility from prose alone.

**Check before changing:** Vitest version versus Node engines and Vite peer range; `vitest` watch versus `vitest run`; split project configs must not discover duplicate tests; mock hoisting and import order; timer restore between tests; abort/unmount guards for stale async results; snapshot scope and churn; coverage thresholds versus actual assertion strength; removed options in migration guides.

## Pest PHP

**Official and platform references**

- Pest documentation: https://pestphp.com/docs/installation , https://pestphp.com/docs/expectations , https://pestphp.com/docs/datasets , https://pestphp.com/docs/hooks , https://pestphp.com/docs/arch-testing , https://pestphp.com/docs/browser-testing , https://pestphp.com/docs/plugins , https://pestphp.com/docs/optimizing-tests .
- Laravel testing, HTTP, database and mocking docs: https://laravel.com/docs/13.x/testing , https://laravel.com/docs/13.x/http-tests , https://laravel.com/docs/13.x/database-testing , https://laravel.com/docs/13.x/mocking ; verify the current Laravel major path on refresh.
- PHPUnit baseline docs: https://docs.phpunit.de/en/13.4/ ; check the exact PHPUnit constraint required by the Pest release.

**Check before changing:** Pest major versus PHP and PHPUnit floors; `RefreshDatabase` versus `DatabaseTransactions` isolation and destructiveness; parallel database isolation; time freezing and cleanup; dataset binding and mock scoping; browser-testing runtime prerequisites; replaced expectation or hook APIs.

## Rust testing

**Official and platform references**

- Rust Book testing: https://doc.rust-lang.org/book/ch11-00-testing.html ; documentation tests: https://doc.rust-lang.org/rustdoc/documentation-tests.html ; `cargo test`: https://doc.rust-lang.org/cargo/commands/cargo-test.html ; targets and features: https://doc.rust-lang.org/cargo/reference/cargo-targets.html .
- Tokio testing and paused time: https://tokio.rs/tokio/topics/testing , https://docs.rs/tokio/latest/tokio/time/fn.pause.html .
- proptest: https://docs.rs/proptest/latest/proptest/ ; cargo-mutants: https://mutants.rs/ ; cargo-fuzz: https://rust-fuzz.github.io/book/cargo-fuzz.html ; Miri: https://github.com/rust-lang/miri ; coverage: https://doc.rust-lang.org/rustc/instrument-coverage.html .
- Specialized security-testing reference: Trail of Bits skills, https://github.com/trailofbits/skills .

**Check before changing:** feature-gated test modules and required features; unit versus integration test crate boundaries; doc-test examples compiling as external users; Tokio runtime flavor and paused-time feature flags; timeouts do not cancel blocking work; proptest regression seeds and shrinking; fuzz/nightly toolchain requirements; mutation/coverage cost versus claim; pinned crate/toolchain versions.

## Project reconnaissance

**Official and platform references**

- npm workspaces: https://docs.npmjs.com/cli/v11/using-npm/workspaces ; pnpm workspaces: https://pnpm.io/workspaces ; Yarn workspaces: https://yarnpkg.com/concepts/workspaces .
- Cargo workspaces: https://doc.rust-lang.org/cargo/reference/workspaces.html ; Cargo manifest: https://doc.rust-lang.org/cargo/reference/manifest.html .
- npm package metadata: https://docs.npmjs.com/cli/v11/configuring-npm/package-json ; Composer schema: https://getcomposer.org/doc/04-schema.md .
- Vitest projects: https://vitest.dev/guide/projects ; Pest installation and test layout: https://pestphp.com/docs/installation .

**Check before changing:** workspace glob support differs by package manager; root scripts do not prove package ownership; config filenames can exist as stubs or examples; skip `node_modules`, `vendor`, `target`, VCS and build output; never read `.env`, lockfiles, secret files or source for reconnaissance; respect symlink boundaries; cap depth/entries/manifests/bytes and expose truncation warnings; preserve deterministic relative-path sorting and avoid executing package scripts.

## Architecture designer

**Official and platform references**

- Use the official docs of each target stack for the APIs being composed, plus operational references such as https://www.postgresql.org/docs/current/ddl-constraints.html and https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html for database invariants and delivery semantics.
- ADR practice: Michael Nygard, "Documenting Architecture Decisions": https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions ; ADR community: https://adr.github.io/ .

**Practitioner synthesis**

- Laravel/PHP: Taylor Otwell's published posts, Nuno Maduro's software-factory writing and Brent Roose's measured performance experiments.
- Vue: Evan You, Anthony Fu and Eduardo San Martin Morote on composition, state boundaries and lifecycle ownership.
- Rust: all seven named practitioners above, especially Mara Bos for concurrency, Nicholas Nethercote and Andrew Gallant for measurement, and Niko Matsakis/Yosh Wuyts for ownership, async and cancellation.
- TypeScript/JavaScript: the named practitioners above for type boundaries, package compatibility, tooling and brownfield constraints.
- Every synthesis must state the transferable invariant, target-specific mechanism and applicability limits. Do not present a language-specific pattern as a universal rule.

**Check before changing:** whether the decision record identifies one owner, constraint and consequence; whether a transaction guarantee survives a crash; whether a unique key can constrain the field that is actually populated at write time; whether a benchmark measures the claimed bottleneck; and whether dated advice is still valid. Prefer counterexamples and failure analysis over motivational summaries.
