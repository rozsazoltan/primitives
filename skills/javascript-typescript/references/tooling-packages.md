# Tooling, configuration and package boundaries

Use this guide for `tsconfig.json`/`jsconfig.json`, module settings, package metadata, dependency categories, ESLint, Prettier and the build pipeline. The installed versions and the project's runtime targets decide the settings; copy a template only after checking the project.

## Compiler configuration

Start from `@tsconfig/bases` when it matches the target runtime, then override only what the project needs. A strict Node ESM setup looks like this:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "declaration": true,
    "sourceMap": true,
    "skipLibCheck": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["src", "test"]
}
```

- `module` and `moduleResolution` must agree with the runtime and loader. Use `NodeNext` for Node packages whose `type` and file extensions are meaningful; use `ESNext`/`Bundler` for Vite-style app code only when the bundler owns resolution. Do not mix settings from different recipes.
- `NodeNext` ESM source imports local files with their emitted extension (for example `./parse.js` from `parse.ts`). Bundler resolution often allows extensionless imports; do not copy those paths into Node source.
- Keep a type-check config (`noEmit: true`, includes tests) and a build config (`outDir`, `rootDir`, declarations) separate if tests should not ship. Inspect the resolved config with `tsc --showConfig` when inheritance is unclear.
- Add `lib` entries for the real target. Browser projects need DOM types; Node projects should not silently depend on DOM globals.
- `skipLibCheck` hides dependency declaration conflicts; it is a pragmatic default for many apps, but investigate errors in your own emitted declarations instead of extending the flag as a permanent excuse.

### JavaScript projects

For plain JavaScript with editor and CI type checking, use `jsconfig.json` or add `// @ts-check` to files:

```json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": true,
    "noEmit": true,
    "strict": true,
    "target": "ES2023",
    "module": "NodeNext",
    "moduleResolution": "NodeNext"
  },
  "include": ["src", "test"]
}
```

JSDoc types in JavaScript follow the same boundary rules as TypeScript: `unknown` for untrusted input, explicit return types on exported functions and runtime checks where data enters.

## Package metadata and ESM boundaries

For a publishable ESM package, make the runtime contract visible in `package.json`:

```json
{
  "name": "reading-list",
  "version": "1.0.0",
  "type": "module",
  "engines": { "node": "^22.13.0 || ^24.0.0 || >=26.0.0" },
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "files": ["dist"],
  "sideEffects": false
}
```

- Include only build output and required files in `files`; inspect the tarball with `npm pack --dry-run` before publishing.
- Keep `exports` aligned with actual emitted paths and declaration files. A package with an `exports` map hides undeclared deep imports; add intentional subpath exports with their own `types` entries.
- `sideEffects: false` helps tree-shaking only when modules truly have no top-level side effects. Do not claim it to hide initialization that consumers need.
- Define `peerDependencies` for host frameworks/plugins the consumer must provide, with ranges matching the supported API. Check peer warnings instead of suppressing them.
- Prefer ESM-first for new browser libraries, CLIs and packages whose dependencies are ESM-only. For a dual CJS/ESM package, test both consumer modes and ensure types match each condition; avoid dual-package hazards by not loading separate mutable instances of the same module.

**An ESM-only plugin fails in a Vite config.** The failure sits at the loader boundary: check the config file, nearest `package.json`, plugin exports and the actual loader; see Node's [package type and ESM](https://nodejs.org/api/packages.html) and Vite's [config guide](https://vite.dev/config/). Prefer a local `.mjs` or `.mts` config for an ESM import instead of changing every `.js` file's meaning. Test both development and production config loading. Do not infer universal `require(esm)` behavior from a Node major; top-level `await` and loader transforms matter.

Apply Anthony Fu's [dependency categories](https://antfu.me/posts/categorize-deps) and [ESM migration trade-offs](https://antfu.me/posts/move-on-to-esm-only) at the consumer boundary. Pack the library and import it in a clean fixture without the workspace's hoisted dev tools. A missing runtime import there reveals a classification mistake that a local build can hide.

- **Categorize dependencies**: `dependencies`/`devDependencies` is not enough information. Track runtime, peer, optional, type-only and build-time packages, and their effect on install boundary, bundle size, security and upgrade scope.
- **ESM-only decisions**: weigh target environment, existing consumers, CLI/browser scope, Node version, dependency graph and migration cost. New packages can be ESM-only; existing packages may need a staged migration with release notes and compatibility tests.
- **Version clarity**: Epoch Semantic Versioning is an exploratory proposal for making breaking-change communication clearer. It does not replace semantic-version ranges or changelogs in your package; state actual compatibility in release notes.

## Dependency categories in practice

| Category | Put in | Check |
| --- | --- | --- |
| Runtime code imported by consumers | `dependencies` | Bundle/load path, tree-shaking, vulnerability exposure |
| Framework/plugin host APIs | `peerDependencies` | Supported range and CI matrix against host versions |
| Optional integrations or adapters | `peerDependencies` + `peerDependenciesMeta` optional where supported | Import is lazy and missing package gives a clear error |
| Types-only imports | `devDependencies` or `dependencies` if published declarations reference them | Emitted `.d.ts` resolves for consumers |
| Tests, lint, build and local tooling | `devDependencies` | CI installs from lockfile; no runtime imports leak in |

Keep one package manager and lockfile per repository unless the project explicitly supports another. Use frozen installs in CI (`npm ci`, `pnpm install --frozen-lockfile` or the project's equivalent), and review lockfile diffs with dependency changes.

- Before adding a package, verify its exact identity, source, maintainer, release, lifecycle scripts, transitive dependencies and license; use the smallest maintained dependency set.
- Avoid ad hoc `npx`/`npm exec` downloads and remote shell installers for tools; prefer repository-pinned binaries.
- Treat audit results as signals, not proof. Never expose secrets or broad credentials to install scripts.
- Review install scripts before running them; do not disable them blindly when packages require them.

## ESLint and Prettier

Use flat config on ESLint 10. Type-aware linting requires the TypeScript parser and a project service; `typescript-eslint`'s presets already configure parser/plugin details.

```js
// eslint.config.js
import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default defineConfig([
  { ignores: ['dist/**', 'coverage/**'] },
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [js.configs.recommended],
  },
  {
    files: ['**/*.{ts,mts,cts}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
```

- Typed presets parse every linted file through a TypeScript project; keep `tsconfig` includes aligned with lint targets. If type information is unavailable, fix configuration instead of disabling the rule globally.
- Prefer project presets such as `@antfu/eslint-config` if the repository already uses them; do not combine two style systems or reformat unrelated code.
- Run Prettier as the formatter and disable ESLint rules that only conflict with formatting. Keep `prettier --check .` in CI and `prettier --write .` for local fixes.
- Treat lint warnings in touched files as debt to resolve. Add narrow inline disables only with a reason, never as a blanket file disable.
- Keep test and config files in the lint/typecheck scope; otherwise examples and test helpers drift first.

## Build and verification split

- Type check: `tsc --noEmit` (or the framework's `vue-tsc` equivalent) catches type errors without producing files.
- Unit/integration tests: Vitest (or another runner) executes compiled/transformed code; see [testing-quality.md](testing-quality.md).
- Production build: let the bundler or `tsc -p tsconfig.build.json` emit from the same source and check the output directory. Avoid transpiling twice with conflicting module formats.
- Node's native TypeScript execution: verify syntax support and version requirements in the Node docs before relying on it in production. A build step or bundler is still appropriate for libraries, path transforms, decorators or declaration output.
- Inspect the built artifact (`dist/`, package tarball) and run at least one smoke import/CLI invocation from a clean directory.

## Review checklist

- Do `module`, `moduleResolution`, `target`, `lib` and `engines` agree with the runtime?
- Does the package `exports` map point to emitted files and declarations that exist?
- Are dependency categories intentional, and are peer ranges tested against supported host versions?
- Is type-aware linting actually resolving a tsconfig, with Prettier handling formatting?
- Does CI run typecheck, lint, format check, tests and build from a frozen install?
- Did you inspect the packaged artifact rather than only source files?
