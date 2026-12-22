# Upgrading JavaScript and TypeScript projects

Use this guide when moving Node/browsers, TypeScript, Vite, Vitest, ESLint, typescript-eslint, Prettier or a package's module format. Establish a passing baseline and upgrade one layer at a time; do not combine a runtime migration with a type-system rewrite unless the task explicitly requires it.

## 1. Record the baseline

```bash
node --version
npm --version          # or the project's package manager
npx tsc --version
npm run typecheck
npm run lint
npm test
npm run build
```

Read `package.json`, the lockfile, `engines`, `tsconfig.json` and CI matrix. Note which scripts actually exist; a missing script is a gap, not a reason to invent one silently. Record warnings and failing checks before changing versions so later failures can be attributed.

## 2. Upgrade order

| Step | Why first | Watch for |
| --- | --- | --- |
| Runtime/toolchain (Node, browsers, CI image) | Determines syntax, APIs and peer ranges | Node LTS support, `engines`, native TypeScript support, browser matrix |
| Package manager/lockfile | Reproduces dependency resolution | Lockfile churn, peer warnings, optional dependencies, duplicate copies |
| TypeScript compiler | Changes diagnostics and config support | Removed/renamed options, declaration output, editor/plugin support |
| Bundler/build tool | Consumes TS and package exports | Node target, plugins, asset handling, ESM/CJS output |
| Test runner/environment | Must run after compiler/bundler | Node/Vite peer ranges, config schema, environment APIs |
| Lint/format tools | Must parse the upgraded syntax | Flat config migration, parser peer version, Prettier conflicts |
| Application/package code | Adopt new APIs deliberately | `@deprecated` usages, unsafe casts, ESM-only dependency changes |

## TypeScript majors and the native compiler

TypeScript 7.x is the native compiler generation and reports roughly an order-of-magnitude faster type checking in its announcement. Speed is not a reason to skip compatibility checks:

1. Read the installed release notes and migration notes for removed or changed options.
2. Confirm `package.json` pins one workspace TypeScript version and that editors/CI use it, not a stale global `tsc`.
3. Run `npx tsc --showConfig` to verify the resolved config after inheritance changes.
4. Compare `npx tsc --noEmit` diagnostics before and after. Fix configuration/type errors rather than adding broad `any` or `@ts-ignore`.
5. Check that declaration emit works for libraries: `npm run build` and inspect `dist/**/*.d.ts`.
6. Verify lint parsing, IDE plugins, test transforms and build plugins support the new compiler/API version. Some tooling may lag even when the compiler is fast.

Keep `strict` enabled when upgrading unless the project has a documented staged plan. New diagnostics from a compiler upgrade are usually real defects or places to narrow types; record deferred errors in a tracked plan, not in unexplained config overrides.

## Vite 8 and Vitest 5

- [Vitest 5.1.2](https://registry.npmjs.org/vitest/5.1.2) accepts Vite `^6.4.0 || ^7.0.0 || ^8.0.0` and Node `^22.12.0 || ^24.0.0 || >=26.0.0`. [ESLint 10.17.0](https://registry.npmjs.org/eslint/10.17.0) raises the Node 22 floor to 22.13. Node 23 and 25 still miss Vitest's range. Test the lowest supported runtime in CI.
- Replace Vitest workspace config with `test.projects` entries; the workspace file is deprecated. Confirm each project's config is discovered once and the root config does not also create a duplicate project. See [testing-quality.md](testing-quality.md).
- Check plugins (`@vitejs/plugin-vue`, framework plugins, coverage/mocking) for peer ranges against the new Vite/Vitest versions.
- Run tests without watch first (`vitest run`) and inspect project/test counts; duplicate or missing suites are common migration errors.
- For browser environments, remember `happy-dom`/`jsdom` are approximations; re-run real-browser smoke tests if browser APIs changed.

## ESLint 10, typescript-eslint 8 and Prettier

Check the parser before upgrading the compiler. [typescript-eslint 8.77.0](https://registry.npmjs.org/typescript-eslint/8.77.0) declares TypeScript `>=4.8.4 <6.1.0`. Keep the compatible compiler while testing a newer parser in isolation. Do not force a TypeScript 7 install through ignored peer constraints. Run a rule that requires type information as well as `tsc` and the package tests; a clean syntax parse proves neither.

- ESLint 10 uses flat config (`eslint.config.js`/`.mjs`). Remove legacy `.eslintrc*` config once migrated and ensure only one config is active.
- Install matching `typescript-eslint` and parser/plugin versions; typed rules need `parserOptions.projectService: true` (or the equivalent project-based configuration supported by the version) and a `tsconfigRootDir`.
- Do not run both old and new configs in CI; verify `eslint --print-config <file>` resolves the intended rules for a JS and a TS file.
- Keep Prettier as formatter. Disable ESLint stylistic rules that fight Prettier, then run `prettier --check .` and `prettier --write .` on touched files only during migration.
- Prefer targeted rule updates over enabling every new preset at once; assess new rules against existing violations.

## ESM, package format and dependency upgrades

Anthony Fu's package notes offer useful migration axes:

- **Move on to ESM-only**: decide by audience and environment, not fashion. Consider browser-targeted libraries, new packages, CLI apps, Node version support, dependency graph and dual-package hazards. A dual package that exposes separate CJS/ESM module instances can break `instanceof`, state and singleton assumptions.
- **Categorize dependencies**: check runtime, peer, optional, type-only and tooling packages separately. A package that looks like a dev dependency can be required at runtime if its code is bundled or a declaration references its types; a runtime `dependencies` entry may bloat consumers if only used at build time.
- **Version signals**: Epoch Semantic Versioning is an experimental proposal to make breaking changes clearer around 0.x; it does not guarantee compatibility. Read each dependency's changelog and test consumer modes rather than upgrading blindly.

For a package migration:

1. Set `type`/`exports` deliberately and include `types` alongside each condition.
2. If dropping CommonJS, release a major version and document the migration; keep a compatibility branch when consumers need time.
3. Test importing the built package from both a clean ESM consumer and (if still supported) a CJS consumer.
4. Run `npm pack --dry-run` and inspect `dist/`, declaration references, bin paths and the `files` list.
5. Check dynamic `import()`, CLI shebangs, `import.meta` and asset URLs in the built output.

## Execution checklist

- [ ] Baseline checks recorded before edits.
- [ ] One version layer upgraded with lockfile diff reviewed.
- [ ] Typecheck, lint, format check, tests and build pass after each layer.
- [ ] Peer dependency warnings investigated; no `--force`/`--legacy-peer-deps` unless documented.
- [ ] Editor uses the workspace compiler version.
- [ ] Package tarball and clean-consumer import tested when publishing.
- [ ] Remaining warnings, skipped checks or rollback steps reported explicitly.
