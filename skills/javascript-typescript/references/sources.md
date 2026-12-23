# Sources and evidence

For API consumers: [OpenAPI 3.1.1](https://spec.openapis.org/oas/v3.1.1.html), [HTTP preconditions](https://www.rfc-editor.org/rfc/rfc9110.html#section-13), [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) and [Web Crypto limitations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API).

Research snapshot: 2026-12-22. Check runtime behavior against the target platform and compatibility against npm package manifests and the project lockfile. Treat practitioner advice as a design choice and historical answers as reproductions, not current API contracts.

## Official language and runtime references

- MDN JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
- MDN Modules: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
- MDN Promises guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises
- MDN Promise reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
- MDN `async function`: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
- MDN control flow and error handling: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling
- MDN functions guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
- MDN objects guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
- MDN keyed collections: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections
- MDN Fetch API usage: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- Node.js packages documentation: https://nodejs.org/api/packages.html
- Node.js ECMAScript modules: https://nodejs.org/api/esm.html
- Node.js test runner: https://nodejs.org/api/test.html
- Node.js TypeScript support: https://nodejs.org/api/typescript.html
- TC39 process: https://tc39.es/process-document/
- ECMAScript specification: https://tc39.es/ecma262/

## TypeScript official references

- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/intro.html
- TypeScript Handbook — basic types: https://www.typescriptlang.org/docs/handbook/2/basic-types.html
- TypeScript Handbook — everyday types: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
- TypeScript Handbook — narrowing: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
- TypeScript Handbook — functions: https://www.typescriptlang.org/docs/handbook/2/functions.html
- TypeScript Handbook — objects: https://www.typescriptlang.org/docs/handbook/2/objects.html
- TypeScript Handbook — generics: https://www.typescriptlang.org/docs/handbook/2/generics.html
- TypeScript Handbook — keyof types: https://www.typescriptlang.org/docs/handbook/2/keyof-types.html
- TypeScript Handbook — typeof types: https://www.typescriptlang.org/docs/handbook/2/typeof-types.html
- TypeScript Handbook — indexed access types: https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html
- TypeScript Handbook — conditional types: https://www.typescriptlang.org/docs/handbook/2/conditional-types.html
- TypeScript Handbook — mapped types: https://www.typescriptlang.org/docs/handbook/2/mapped-types.html
- TypeScript Handbook — template literal types: https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html
- TypeScript Handbook — classes: https://www.typescriptlang.org/docs/handbook/2/classes.html
- TypeScript Handbook — modules: https://www.typescriptlang.org/docs/handbook/2/modules.html
- TypeScript declaration files: https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html
- TypeScript declaration do's and don'ts: https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html
- TypeScript `tsconfig.json`: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html
- TSConfig reference: https://www.typescriptlang.org/tsconfig/
- TypeScript Design Goals (wiki): https://github.com/microsoft/TypeScript/wiki/TypeScript-Design-Goals
- Announcing TypeScript 7.1: https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/
- TypeScript blog: https://devblogs.microsoft.com/typescript/
- `@tsconfig/bases`: https://github.com/tsconfig/bases

## Tooling and testing official references

- [Vitest environment and CSS imports](https://vitest.dev/guide/environment.html).
- Version-specific manifests: [Vitest](https://registry.npmjs.org/vitest/5.1.2), [ESLint](https://registry.npmjs.org/eslint/10.17.0), [typescript-eslint](https://registry.npmjs.org/typescript-eslint/8.77.0). Check their intersection, not the newest version of each tool separately.

- ESLint flat config: https://eslint.org/docs/latest/use/configure/configuration-files
- ESLint rules: https://eslint.org/docs/latest/rules/
- typescript-eslint typed linting: https://typescript-eslint.io/getting-started/typed-linting
- typescript-eslint rules: https://typescript-eslint.io/rules/
- Prettier options: https://prettier.io/docs/options
- Prettier integrating with linters: https://prettier.io/docs/integrating-with-linters
- Vite guide: https://vite.dev/guide/
- Vite config: https://vite.dev/config/
- Vite build guide: https://vite.dev/guide/build.html
- Vitest guide: https://vitest.dev/guide/
- Vitest features: https://vitest.dev/guide/features.html
- Vitest mocking: https://vitest.dev/guide/mocking.html
- Vitest coverage: https://vitest.dev/guide/coverage.html
- Vitest projects: https://vitest.dev/guide/projects.html
- web.dev performance learning path: https://web.dev/learn/performance/
- web.dev optimize JavaScript execution: https://web.dev/articles/optimize-javascript-execution

## Practitioner writings

- Anthony Fu, Categorize Your Dependencies: https://antfu.me/posts/categorize-deps
- Anthony Fu, Async, Sync, in Between: https://antfu.me/posts/async-sync-in-between
- Anthony Fu, Move on to ESM-only: https://antfu.me/posts/move-on-to-esm-only
- Anthony Fu, Epoch Semantic Versioning: https://antfu.me/posts/epoch-semver
- Anthony Fu, Pluggable, Extensible, and Playful DevTools: https://antfu.me/posts/pluggable-extensible-playful-devtools
- Matt Pocock, Should You Declare Return Types?: https://www.totaltypescript.com/should-you-declare-return-types
- Matt Pocock, Why I Don't Like Enums: https://www.totaltypescript.com/why-i-dont-like-typescript-enums
- Matt Pocock, How to Create an npm Package: https://www.totaltypescript.com/how-to-create-an-npm-package
- Josh Goldberg, If I Wrote a Linter, Part 1: Architecture: https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-1-architecture/
- Josh Goldberg, If I Wrote a Linter, Part 2: Developer Experience: https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-2-developer-experience/
- Josh Goldberg, If I Wrote a Linter, Part 3: Ecosystem: https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-3-ecosystem/
- Josh Goldberg, If I Wrote a Linter, Part 4: Summary: https://www.joshuakgoldberg.com/blog/if-i-wrote-a-linter-part-4-summary/
- Marius Schulz, blog: https://mariusschulz.com/
- Marius Schulz, Assertion Functions: https://mariusschulz.com/blog/assertion-functions-in-typescript
- Marius Schulz, Optional Chaining: https://mariusschulz.com/blog/optional-chaining-the-operator-in-typescript
- Marius Schulz, Const Assertions: https://mariusschulz.com/blog/const-assertions-in-literal-expressions-in-typescript
- Addy Osmani, blog: https://addyosmani.com/blog/
- Addy Osmani, Brownfield Agentic Engineering: https://addyosmani.com/blog/brownfield-agentic-engineering/
- Addy Osmani, Agentic Code Quality: https://addyosmani.com/blog/agentic-code-quality/
- Jake Archibald, blog: https://jakearchibald.com/

## Repository Stack Overflow archive

- Author answer history: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes
- Archive snapshot: `stackoverflow/rozsazoltan/` in this repository, saved 2026-12-22T17:00:45.419Z; pinned commit `c46ccf7464670f13eb3c937722f5cc4d4b0a5349`.
- Coverage details, selection rules and archive lookup instructions: [cases.md](cases.md).
- Stack Overflow content licensing: https://stackoverflow.com/help/licensing

The skill's "own experience" component is the maintained Stack Overflow answers archive above combined with the repository conventions observed while writing these packages. No separate private notebook was supplied.
