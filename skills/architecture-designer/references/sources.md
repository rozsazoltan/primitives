# Verified sources and attribution

Research snapshot: 2026-12-22. Use official documentation for API contracts, practitioner writing for design trade-offs and archived answers for historical examples. [Practitioner principles](practitioner-principles.md) and [cross-stack decisions](cross-stack-decisions.md) distinguish source observations from local recommendations.

## Leadership and ecosystem writings

- Taylor Otwell, "A letter to the Laravel community" (2026-12-01): https://laravel.com/blog/a-letter-to-the-laravel-community
- Taylor Otwell, "Introducing Laravel Rust" (2026-12-01): https://laravel.com/blog/introducing-laravel-for-rust
- The Laravel Podcast, "Laravel Beyond PHP: Taylor Otwell on Laravel Rust and more": https://laravelpodcast.com/episodes/laravel-beyond-php-taylor-otwell-on-laravel-rust-and-more
- Evan You: https://evanyou.me/
- Evan You / Vue Point posts: Vue 3.5 https://blog.vuejs.org/posts/vue-3-5 ; Vue 3.4 https://blog.vuejs.org/posts/vue-3-4 ; Vue 3.3 https://blog.vuejs.org/posts/vue-3-3 ; earlier writing https://blog.evanyou.me/
- Vue "Ways of Using Vue": https://vuejs.org/guide/extras/ways-of-using-vue.html
- Vue "Composition API FAQ": https://vuejs.org/guide/extras/composition-api-faq.html
- Anthony Fu:
  - Categorize Your Dependencies: https://antfu.me/posts/categorize-deps
  - Async, Sync, in Between: https://antfu.me/posts/async-sync-in-between
  - Move on to ESM-only: https://antfu.me/posts/move-on-to-esm-only
  - Epoch Semantic Versioning: https://antfu.me/posts/epoch-semver
  - Pluggable, Extensible, and Playful DevTools: https://antfu.me/posts/pluggable-extensible-playful-devtools
- Nuno Maduro:
  - What Is a Software Factory?: https://nunomaduro.com/posts/what-is-a-software-factory
  - Everything New in PHP 8.6: https://nunomaduro.com/posts/everything-new-in-php-8-6
  - Pest docs: Why Pest https://pestphp.com/docs/why-pest ; Architecture Testing https://pestphp.com/docs/arch-testing ; Type Coverage https://pestphp.com/docs/type-coverage ; Mutation Testing https://pestphp.com/docs/mutation-testing ; PHPStan plugin https://pestphp.com/docs/phpstan ; Writing Tests https://pestphp.com/docs/writing-tests ; Expectations https://pestphp.com/docs/expectations

## Rust

- [Cargo feature unification](https://doc.rust-lang.org/cargo/reference/features.html#feature-unification): why a feature is not equivalent to a JS peer dependency.

- The Rust Programming Language (edition 2024; targets Rust 1.98+): https://doc.rust-lang.org/book/
- The Cargo Book: https://doc.rust-lang.org/cargo/
- Cargo Contributor Guide — Design Principles: https://doc.crates.io/contrib/design.html
- Rust Reference: https://doc.rust-lang.org/reference/
- Error Index: https://doc.rust-lang.org/error_codes/
- Clippy usage and lints: https://doc.rust-lang.org/clippy/usage.html ; https://doc.rust-lang.org/clippy/lints.html
- Rust Style Guide: https://doc.rust-lang.org/style-guide/
- Rust API Guidelines: https://rust-lang.github.io/api-guidelines/
- Rustup book: https://rust-lang.github.io/rustup/
- RustSec: https://rustsec.org/
- Rust blog (Rust 1.100.1): https://blog.rust-lang.org/2026/11/27/Rust-1.100.1/ ; Rust 1.100.0: https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/
- Async Book: https://rust-lang.github.io/async-book/
- Tokio tutorial and blog: https://tokio.rs/tokio/tutorial ; https://tokio.rs/blog
- Laravel Rust official docs (beta; Rust 1.99+, Axum/Tokio): https://laravel.com/rust/docs ; installation https://laravel.com/rust/docs/installation ; structure https://laravel.com/rust/docs/structure ; lifecycle https://laravel.com/rust/docs/lifecycle ; routing https://laravel.com/rust/docs/routing ; models https://laravel.com/rust/docs/models ; model relationships https://laravel.com/rust/docs/model-relationships ; migrations https://laravel.com/rust/docs/migrations ; validation https://laravel.com/rust/docs/validation ; queues https://laravel.com/rust/docs/queues ; workflows https://laravel.com/rust/docs/workflows ; testing https://laravel.com/rust/docs/testing ; handlers https://laravel.com/rust/docs/handlers ; tasks https://laravel.com/rust/docs/tasks ; http client https://laravel.com/rust/docs/http-client ; authentication https://laravel.com/rust/docs/authentication ; deployment https://laravel.com/rust/docs/deployment ; upgrading https://laravel.com/rust/docs/upgrading
- Niko Matsakis, baby steps: https://smallcultfollowing.com/babysteps/ ; "The borrow checker within": https://smallcultfollowing.com/babysteps/blog/2024/06/02/the-borrow-checker-within/
- Mara Bos, blog: https://blog.m-ou.se/ ; Rust Atomics and Locks (free online): https://marabos.nl/atomics/
- Jon Gjengset, Rust for Rustaceans: https://rust-for-rustaceans.com/

## PHP, Laravel and testing

- Laravel PHP 13.x docs: root https://laravel.com/php/docs ; installation https://laravel.com/php/docs/installation ; lifecycle https://laravel.com/php/docs/lifecycle ; container https://laravel.com/php/docs/container ; providers https://laravel.com/php/docs/providers ; routing https://laravel.com/php/docs/routing ; validation https://laravel.com/php/docs/validation ; eloquent https://laravel.com/php/docs/eloquent ; queues https://laravel.com/php/docs/queues ; testing https://laravel.com/php/docs/testing ; deployment https://laravel.com/php/docs/deployment ; upgrade https://laravel.com/php/docs/upgrade
- Laravel PHP tooling docs: Pint https://laravel.com/php/docs/pint ; Octane https://laravel.com/php/docs/octane ; packages https://laravel.com/php/docs/packages
- PHP manual: https://www.php.net/manual/en/
- PHP-FIG PER Coding Style 3.1: https://www.php-fig.org/per/coding-style/
- Composer docs: https://getcomposer.org/doc/
- PHP: The Right Way: https://phptherightway.com/
- Spatie guidelines: https://spatie.be/guidelines ; Laravel https://spatie.be/guidelines/laravel ; secure coding https://spatie.be/guidelines/secure-coding
- PHPStan getting started: https://phpstan.org/user-guide/getting-started
- Pest docs root: https://pestphp.com/docs/
- Vitest guide: https://vitest.dev/guide/ ; features https://vitest.dev/guide/features.html ; mocking https://vitest.dev/guide/mocking.html ; coverage https://vitest.dev/guide/coverage.html ; projects https://vitest.dev/guide/projects.html

## TypeScript, JavaScript and web platform

- [npm package.json: peerDependencies](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#peerdependencies) for compatibility with the host runtime.

- MDN JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
- Node.js docs: packages https://nodejs.org/api/packages.html ; ESM https://nodejs.org/api/esm.html ; test runner https://nodejs.org/api/test.html ; TypeScript support https://nodejs.org/api/typescript.html
- TypeScript Design Goals: https://github.com/microsoft/TypeScript/wiki/TypeScript-Design-Goals
- TypeScript 7.1 announcement: https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/
- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/intro.html ; TSConfig reference https://www.typescriptlang.org/tsconfig/
- TypeScript declaration do's and don'ts: https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html
- ESLint flat config: https://eslint.org/docs/latest/use/configure/configuration-files
- typescript-eslint typed linting: https://typescript-eslint.io/getting-started/typed-linting
- Prettier integrating with linters: https://prettier.io/docs/integrating-with-linters
- web.dev performance: https://web.dev/learn/performance/ ; optimize JavaScript execution https://web.dev/articles/optimize-javascript-execution
- Matt Pocock: return types https://www.totaltypescript.com/should-you-declare-return-types ; enums https://www.totaltypescript.com/why-i-dont-like-typescript-enums ; npm packages https://www.totaltypescript.com/how-to-create-an-npm-package
- Josh Goldberg, "If I Wrote a Linter": Part 1 Architecture https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-1-architecture/ ; Part 2 Developer Experience https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-2-developer-experience/ ; Part 3 Ecosystem https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-3-ecosystem/ ; Part 4 Summary https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-4-summary/
- Marius Schulz: https://mariusschulz.com/ ; Assertion Functions https://mariusschulz.com/blog/assertion-functions-in-typescript ; Optional Chaining https://mariusschulz.com/blog/optional-chaining-the-operator-in-typescript ; Const Assertions https://mariusschulz.com/blog/const-assertions-in-literal-expressions-in-typescript
- Addy Osmani: Brownfield Agentic Engineering https://addyosmani.com/blog/brownfield-agentic-engineering/ ; Agentic Code Quality https://addyosmani.com/blog/agentic-code-quality/ ; blog https://addyosmani.com/blog/
- Jake Archibald, web platform writing: https://jakearchibald.com/
- Vue ecosystem references: VueUse https://vueuse.org/ ; Vue Router https://router.vuejs.org/ ; Pinia https://pinia.vuejs.org/ ; Vite https://vite.dev/guide/ ; Vue style guide https://vuejs.org/style-guide/

## API contracts and offline clients

- [OpenAPI 3.1.1](https://spec.openapis.org/oas/v3.1.1.html), [HTTP preconditions](https://www.rfc-editor.org/rfc/rfc9110.html#section-13) and [HTTP caching](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2.2).
- MDN: [service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers), [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API), [storage quotas](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria), [Web Storage](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) and [Web Crypto limitations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API).

## Security verification

- Select applicable [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) requirements for web boundaries. Use the [Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) to derive denied-object and cross-tenant tests.
- Use [NIST SSDF](https://csrc.nist.gov/Projects/ssdf) for development and release practices, including dependency review. Mapping a control to an ADR does not prove implementation or compliance.

## Architecture documentation

- [PHP query builder](https://laravel.com/php/docs/queries) and [Rust query builder](https://laravel.com/rust/docs/queries): compare data semantics and runtime behavior separately.
- Brent Roose: [initial replay](https://stitcher.io/blog/processing-11-million-rows) and [follow-up](https://stitcher.io/blog/11-million-rows-in-seconds); Andrew Gallant: [benchmark methodology](https://burntsushi.net/ripgrep/).
- [Mara Bos on atomicity](https://mara.nl/atomics/atomics.html) and [Yosh Wuyts on cancellation](https://blog.yoshuawuyts.com/async-cancellation-1/).
- [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html), [aggregation tutorial](https://www.postgresql.org/docs/current/tutorial-agg.html) and [AWS transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) for the booking ADRs and report examples.

- Michael Nygard, "Documenting Architecture Decisions" (2011-11-15): https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- ADR community: https://adr.github.io/

## Supplemental archive (not primary authority)

- Stack Overflow answer history: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes
- Archived snapshot in this repository: `stackoverflow/rozsazoltan/`, 840 questions / 896 answers, saved 2026-12-22T17:00:45.419Z; pinned commit `c46ccf7464670f13eb3c937722f5cc4d4b0a5349`.
- Historical answers are optional leads for symptoms, not primary authority. Current official docs, release notes and named practitioners take precedence, followed by repository conventions and verified local evidence. Each sibling skill links relevant archived cases where they exist (Rust has zero archived Rust-tagged cases).

## Caveats

- Release observations below are independent. In particular, typescript-eslint 8.77.0 [requires TypeScript below 6.1](https://registry.npmjs.org/typescript-eslint/8.77.0); do not use the list as an install command.

- Laravel Rust is beta and explicitly allows breaking changes before 1.0; installed docs in an actual project are authoritative.
- Anthony Fu's quansync and Epoch Semantic Versioning are exploratory ideas, not project standards.
- Version baselines observed on 2026-12-22: Laravel PHP 13.49.0, Laravel Rust beta (Rust 1.99+), Rust 1.100.1, Vue 3.5.48, Vue Router 5.7.6, Pinia 4.1.1, VueUse 15.1.0, Vite 8.4.5, Vitest 5.1.2, TypeScript 7.1.2, ESLint 10.17.0, typescript-eslint 8.77.0, Prettier 3.10.3, Pest 5.5.0, PHPStan 2.4.1, Larastan 3.16.0. Read the project lockfile and official docs before version-specific advice.
