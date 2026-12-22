# TypeScript types and program design

Use this guide for type modeling, strictness, narrowing, generics, utility types and declaration boundaries. The installed compiler and `tsconfig.json` decide the available features; read TypeScript 7.x release notes and the handbook when a flag or behavior is unfamiliar.

## Start strict and make boundaries explicit

- Enable `strict` in new projects. Add `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, `verbatimModuleSyntax` and `isolatedModules` where compatible with the toolchain.
- Treat `unknown` as the input type for JSON, storage, message payloads, environment variables and third-party data. Narrow or validate before using the value.
- Isolate `any` and type assertions (`as`) at the narrowest adapter boundary. A comment should explain why the assertion is safe; prefer a runtime guard that returns a type predicate.
- Types are erased at build time. `Book` annotations do not validate `response.json()`, form values or `localStorage`. Pair types with runtime guards or a schema validator at trust boundaries.
- Prefer readonly inputs (`readonly T[]`, `Readonly<T>`, `as const`) when a function does not mutate its input. Do not freeze every internal value by default.

## Model domain states with unions

```ts
type SyncState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ready'; items: readonly Task[] }
  | { status: 'error'; message: string }

function render(state: SyncState): string {
  switch (state.status) {
    case 'idle':
      return 'No data yet'
    case 'loading':
      return 'Loading tasks...'
    case 'ready':
      return `${state.items.length} tasks`
    case 'error':
      return `Could not load: ${state.message}`
  }
}
```

- Model mutually exclusive states as a discriminated union instead of a bag of optional boolean/null fields. It prevents impossible combinations such as `{ loading: true, error: 'offline' }`.
- Use string literal unions (`'queued' | 'reading' | 'finished'`) and `as const` objects for closed sets. Avoid numeric enums in new code: they create runtime objects, reverse mapping surprises and less direct JSON/debug output. Follow an existing codebase's enum convention when editing it.
- Keep `switch` exhaustive with a `never` check when a union may grow:

```ts
function assertNever(value: never): never {
  throw new Error(`Unexpected variant: ${JSON.stringify(value)}`)
}
```

- Use branded or nominal-newtype patterns only when two strings/numbers must not mix (IDs, currency codes). Keep branding out of serialized payloads unless you add runtime validation.

## Narrowing, guards and assertions

- Narrow with `typeof`, `Array.isArray`, `in`, `instanceof`, truthiness (careful with `0`/`''`) and discriminant fields. Avoid boolean flags that force duplicate casts.
- Write user-defined guards for reusable checks:

```ts
type TaskStatus = 'queued' | 'reading' | 'finished'
type Task = { id: string; title: string; status: TaskStatus }

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return typeof item.id === 'string'
    && typeof item.title === 'string'
    && (item.status === 'queued' || item.status === 'reading' || item.status === 'finished')
}
```

- Assertion functions (`asserts value is T`) can be useful in tests or internal invariant checks, but they are easy to misuse across modules and cannot be expressed as arrow functions. Prefer guards returning `boolean` at API boundaries.
- Use `satisfies` to check an object against a type while keeping narrow literal inference. Do not use `as` to silence a real mismatch.

## Generics and utility types

- Add a generic only when input and output relationships depend on the type. Do not generalize a function to one call site.
- Constrain generics meaningfully (`T extends { id: string }`) and let inference work; callers should rarely need explicit type arguments.

```ts
function indexById<T extends { id: string }>(items: readonly T[]): Map<string, T> {
  return new Map(items.map(item => [item.id, item]))
}

type Draft<T> = { -readonly [K in keyof T]: T[K] | null }
type StatusCounts = Record<TaskStatus, number>
```

- Use `keyof`, indexed access (`T['id']`), `typeof` on values, mapped types and conditional types when modeling library-level relationships. Template literal types are useful for event names or CSS-like keys, but avoid type-level string parsers and deep conditional chains in application code.
- `Parameters<T>` and `ReturnType<T>` help derive function types; overloaded functions may require selecting an overload or defining a concrete signature instead of assuming `Parameters` captures every overload.
- Use `NoInfer` or helper wrappers only when inference genuinely picks the wrong site; prefer splitting functions first.
- TypeScript's design goals explicitly reject a provably sound type system and runtime type metadata. Tests and runtime validation cover those gaps.

## Functions, classes and return types

[Matt Pocock's return type advice](https://www.totaltypescript.com/should-you-declare-return-types) is useful at a public boundary: declare what a consumer may depend on, then let local expressions infer their precise types. [Marius Schulz's assertion functions](https://mariusschulz.com/blog/assertion-functions-in-typescript) address a different problem: proving a runtime condition to the compiler.

```ts
function assertPresent<T>(value: T, field: string): asserts value is NonNullable<T> {
  if (value === null || value === undefined) throw new TypeError(`Missing ${field}`)
}
```

Test `null` and `undefined` as failures, and `0`, `false` and `''` as present values. This check proves presence only. An `asserts value is Book` signature without a corresponding runtime shape check is as misleading as `as Book`. Test a malformed payload separately.

- Declare explicit return types for exported top-level functions and methods when the implementation could drift or expose an accidental `any`. Local callbacks and small inline functions can rely on inference. Exported UI components follow the framework's conventions.
- Type `this` explicitly when a function is called with a receiver:
  `function label(this: Task): string { return this.title }`.
- Use `private`/`#fields` for true invariants, `protected` sparingly, and prefer composition over inheritance. Mark overrides with `override`.
- Built-in utility types cover most transformations (`Pick`, `Omit`, `Partial`, `Required`, `Readonly`, `Record`, `Exclude`, `Extract`, `NonNullable`). Prefer them over reproducing structural copies by hand.
- Do not overuse `NonNullable` or `!` to quiet strict-null errors; narrow the value at the point where its presence is guaranteed.

## Declarations, modules and compiler behavior

- Use `import type` for types and `export type` for re-exported type-only symbols; this matches `verbatimModuleSyntax` and avoids runtime imports that might not exist.
- Use module augmentation (`declare module 'library'`) in a dedicated `.d.ts` or typed file for extending third-party types, not to alter unrelated application types.
- Declaration files describe external APIs. Prefer generating them from typed source; hand-authored declarations follow the TypeScript declaration do's and don'ts and never use `any` as a shortcut.
- Keep public generics and unions readable in editor hovers. If a diagnostic is unreadable, add an explicit intermediate type or split the abstraction.
- TypeScript 7.x uses the native compiler implementation. Verify that the project's compiler flags, declaration output, editor, lint parser and build plugins support the installed version; measure behavior with the project's type-check script instead of assuming compatibility.

## Error modeling

- Use typed result unions when callers must branch on expected outcomes, and exceptions for unexpected failures:

```ts
type Result<T, E extends Error = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E }

function parsePort(input: string): Result<number, RangeError> {
  const port = Number(input)
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    return { ok: false, error: new RangeError(`Invalid port: ${input}`) }
  }
  return { ok: true, value: port }
}
```

- In `catch (error)`, treat `error` as `unknown` unless the project has checked its type. Preserve `cause` when wrapping.
- Validate async cleanup and error paths with tests; TypeScript cannot prove that a rejected promise is handled.

## Review checklist

- Are external values `unknown` and runtime-validated before entering typed code?
- Are states discriminated unions rather than optional-field combinations?
- Are generics and conditional types justified by a real relationship, not cleverness?
- Do exported function return types stay explicit and readable?
- Are assertions, non-null checks and enums kept narrow and intentional?
- Are `tsconfig` strictness and module settings compatible with the toolchain?
