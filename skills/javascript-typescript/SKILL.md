---
name: javascript-typescript
description: Use when writing, reviewing, debugging, testing or upgrading JavaScript or TypeScript code. Covers modern JavaScript runtime and DOM boundaries, TypeScript type-system design and strictness, tsconfig, ESM packages and publishing, ESLint and Prettier, Vitest and Node testing and a complete worked example, grounded in official docs and named practitioners.
---

# JavaScript & TypeScript

Establish the target runtimes (browsers, Node, workers, edge) and inspect `package.json`, the lockfile, `tsconfig.json`, bundler and test config. Check the [toolchain intersection](references/upgrading.md) before choosing versions. The TypeScript 7.1.2 release and typescript-eslint 8.77.0 are not compatible; the [worked example](references/examples.md) uses TypeScript 6.

## Core stance

- Types are a design and editor tool, not runtime validation. Validate JSON, forms, storage and messages where they enter the program; keep runtime guards next to the types they prove.
- Model the domain with narrow unions, discriminated states and explicit boundaries. Prefer simple, readable types over type-level puzzles unless the project is a type library.
- Keep modules and package boundaries explicit. Match the module format, compiler settings and build tool to the actual runtime; avoid accidental dual-package or resolution mismatches.
- Treat lint, formatting, type checking, tests and builds as separate checks with distinct jobs. Enable type-aware lint rules where they catch real defects; format with Prettier instead of lint rules.
- Test behavior and contracts, not implementation details. Inject I/O boundaries so async, timeout and failure paths stay deterministic.
- Upgrade one layer at a time with the lockfile, release notes and a passing check baseline. Read the current docs before copying older patterns.

## Choose the load path

Read only the row that matches the current task; do not preload every reference. Current official docs, upstream release notes and named practitioners are the first authority. Archived cases are a supplemental lookup for historical symptoms, not an API contract.

| Task | Read first |
| --- | --- |
| Modern JavaScript: values, equality, functions, modules, async, DOM boundaries | [references/javascript-language.md](references/javascript-language.md) |
| TypeScript modeling, narrowing, generics, utility types, modules and errors | [references/typescript-types.md](references/typescript-types.md) |
| tsconfig, ESM/package publishing, dependency categories, ESLint, Prettier, builds | [references/tooling-packages.md](references/tooling-packages.md) |
| Vitest projects, Node tests, async/type tests, linting quality and CI | [references/testing-quality.md](references/testing-quality.md) |
| Complete TypeScript package and CLI with config, runtime parsing and tests | [references/examples.md](references/examples.md) |
| Upgrade TypeScript, Node, Vite, Vitest, ESLint or module format | [references/upgrading.md](references/upgrading.md) |
| Optional archive lookup: supplemental Stack Overflow cases | [references/cases.md](references/cases.md) |
| Verified links and evidence behind this skill | [references/sources.md](references/sources.md) |

## Optional archived cases

[references/cases.md](references/cases.md) indexes relevant historical questions from the repository snapshot (`stackoverflow/rozsazoltan`, archived 2026-12-22). It is an optional lead, not primary guidance. Framework-specific cases live in the Laravel and Vue skills; styling cases live in the Tailwind CSS skill when installed. Answers may predate current versions or TypeScript 7; verify every claim against current docs and the installed toolchain.

## Default verification commands

Use the project's own scripts and package manager when present. A typical order is:

```bash
npm run typecheck   # tsc --noEmit or the project's equivalent
npm run lint
npm test
npm run build
```

For a project without scripts, call the local binaries (for example `npx tsc --noEmit`, `npx eslint .`, `npx vitest run`, `npx prettier --check .`) after confirming they are installed in the project.
