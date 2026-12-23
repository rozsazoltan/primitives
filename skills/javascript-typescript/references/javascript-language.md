# JavaScript language and runtime

Use this guide for the JavaScript half of the skill: values, functions, objects, collections, modules, async work, errors and browser/DOM boundaries. Establish the target runtimes before choosing syntax or APIs; `package.json`, lockfile, build target and deployment config are the source of truth.

## Runtime and module model

| Runtime or target | What to establish first |
| --- | --- |
| Browser or webview | Supported browsers, ESM support, polyfill budget, CSP and the DOM/Web APIs used |
| Node.js | `engines`, ESM vs CommonJS, native TypeScript support or build step, filesystem/network boundary |
| Edge, worker or serverless | Which globals exist, CPU and duration limits, cold-start and streaming constraints |
| Bundler | `module`/`moduleResolution` settings, output format, asset and environment replacement rules |

- Modern application code should use ESM (`import`/`export`) and strict semantics. Check whether imported dependencies are ESM-only before adding them to a CommonJS consumer.
- Keep environment access (DOM, `window`, `process`, filesystem, environment variables) behind adapters at the edges so the core stays testable.
- Avoid libraries with top-level side effects; expose initialization explicitly. Use dynamic import for genuinely lazy or optional modules, not as a default.
- Verify target support against MDN, the Node API docs or the active bundler docs instead of assuming every browser or runtime has the newest API.

## Values, equality and numbers

```js
const missing = value === null || value === undefined
const count = Number.parseInt(input, 10)

if (!Number.isSafeInteger(count) || count < 0) {
  throw new RangeError(`Invalid count: ${input}`)
}
```

- Use `===` for equality. Use `Number.isNaN(value)` for NaN checks, `Array.isArray(value)` for arrays and `Number.isSafeInteger(value)` before integer arithmetic.
- Use `BigInt` when values can exceed `Number.MAX_SAFE_INTEGER`; do not mix `BigInt` and `Number` operands or silently lose precision in JSON.
- `typeof null` is `'object'`, `typeof []` is `'object'` and `typeof someFunction` is `'function'`. Do not infer object shape from `typeof`.
- Understand truthiness at boundaries: `0`, `''`, `false`, `null`, `undefined` and `NaN` are falsy. Prefer explicit checks when zero or an empty string is a valid value.
- Use `??` only for nullish fallback and `||` when any falsy value should trigger the default. Avoid `??` chains that hide missing configuration.
- Spread copies are shallow. Copy nested objects or arrays explicitly when the old and new states must not share references.

## Functions, objects and classes

- Prefer small functions with explicit inputs and outputs. Avoid boolean-flag parameters that create two functions in one; split the operation when it improves readability.
- Use optional chaining for genuinely optional paths, not to hide invariant violations. `user?.profile?.name` returning `undefined` is not a substitute for fixing a missing required relation.
- Prefer object property shorthand, destructuring with defaults and computed property names where they remove repetition.
- Use `Map` for dynamic keys and any key type other than strings/symbols; use `Set` for membership. Plain objects retain prototype keys and coerce keys to strings.
- Avoid mutating shared arrays or objects in place. Return new values at application boundaries; `[...items].sort((a, b) => a.order - b.order)` avoids surprising callers that still hold the original list.
- Use `class` when identity, private fields, inheritance or API conventions call for it. Prefer composition and plain objects otherwise; avoid prototype mutation.
- Bind `this` explicitly with arrow functions in callbacks or with a bound method/class field. Do not pass an unbound method as an event handler.

## Collections and iteration

```js
const byId = new Map(tasks.map(task => [task.id, task]))
const visible = tasks.filter(task => task.status === 'open')
const sorted = [...visible].sort((a, b) => a.title.localeCompare(b.title))
```

- Use `for...of` for early exits and `map`/`filter`/`reduce` for transformations where the intent is clearer.
- Do not mutate a collection while iterating over it accidentally; build a new collection or iterate over a copied array.
- `localeCompare` is useful for user-visible sorting; pass the intended locale or compare canonical IDs for deterministic data ordering.
- Sum or merge records in a single pass only when profiling justifies it; readability first unless hot paths are measured.

## Modules and package boundaries

- Export the smallest useful public surface. Keep internal helpers unexported and re-export only stable entry points from `index` files.
- Match import specifiers to the runtime: Node ESM requires explicit file extensions and package `exports`; bundlers may allow extensionless imports. Do not copy bundler assumptions into Node source.
- Keep shared code free of cycles. If two modules need each other, move the shared contract into a third module.
- Use `import type` for type-only imports so compilation can erase them cleanly.

## Async work, cancellation and errors

```js
async function loadTask(id, signal) {
  const response = await fetch(`/api/tasks/${id}`, {
    headers: { Accept: 'application/json' },
    signal,
  })
  if (!response.ok) {
    throw new Error(`Task request failed with HTTP ${response.status}`)
  }
  return response.json()
}
```

- `async`/`await` is Promise syntax over the same event loop; it does not make CPU-bound work concurrent. Move large synchronous work to a worker/thread or chunk it.
- Independent reads can use [`Promise.all`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises). A rejection does not cancel sibling requests. If one failure invalidates the batch, share an abort signal and cancel pending reads on failure. Use `Promise.allSettled` when each outcome matters. Neither method limits concurrency; bound the work before starting requests.
- Propagate `AbortSignal` from the controller that owns the request lifecycle. Do not create an internal signal that callers cannot abort. See [examples.md](examples.md) for composed timeout and caller cancellation.
- Catch errors at the boundary that can decide what to do. Do not swallow an error in a broad `catch {}`; rethrow with context using `{ cause }` when the original error is useful.
- Throw `Error` instances (or subclasses), not strings. Keep custom errors focused on cases callers can handle programmatically.
- In browser code, check `response.ok` and runtime-validate the parsed JSON before treating it as a typed value. `fetch` rejects on network errors but not on HTTP 4xx/5xx.

## Consume a PHP or Rust API

Start with one operation, for example `listAvailability({ cursor, signal })`. Keep it independent of Vue. Use the existing HTTP client and a runtime parser before adding an SDK, code generator or storage adapter. Document one [OpenAPI](https://spec.openapis.org/oas/v3.1.1.html) example with authentication, bounds, pagination, status codes, errors and cache policy. Share the fixture with the producer:

```json
{"items":[{"id":"s_8","startsAt":"2026-12-23T09:00:00Z"}],"next":null}
```

- Cap elapsed time and decoded bytes before parsing, then validate item count, opaque string IDs, UTC timestamps and a required string-or-null cursor. Process one page at a time; stop on a repeated cursor or exhausted budget. Return only documented fields. Never derive paths or queries from database metadata.
- For conditional GET, handle `304` **before** `response.ok` and JSON parsing. Reuse only the matching validated representation for the current identity, tenant, permissions, query and contract version. If missing, retry once without the validator. A `401` or `403` must not fall through to an offline cache. See [HTTP preconditions](https://www.rfc-editor.org/rfc/rfc9110.html#section-13).
- Store only approved snapshots in [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API). Set expiry and byte limits, handle quota errors and reject unknown schema versions. Keep private data and keys out of Web Storage. Encryption at rest needs separate key protection; unlocked data is visible to the running app.
- If offline edits are necessary, persist a bounded queue with operation IDs and base versions. Replay only under the original identity after renewed authorization. Require server deduplication and surface conflicts. Never retry arbitrary writes automatically.
- Measure compressed transfer and peak memory before changing wire formats. Prefer public JSON keys over a login-time schema exchange. If compact tuples earn their cost, ship a versioned decoder with the client and reject unknown versions.

Test a valid fixture and one meaningful boundary such as an oversized stream, stale account or lost acknowledgement. Keep UI assertions in the consuming app.

## Browser and DOM boundaries

- Prefer `textContent` over `innerHTML` for untrusted text. Sanitize at the boundary if rich HTML is genuinely required; do not build HTML strings from user data.
- Register listeners with a cleanup owner. `AbortController` works as a listener cleanup token for `addEventListener`:

```js
const listeners = new AbortController()
button.addEventListener('click', onClick, { signal: listeners.signal })
// On unmount or teardown:
listeners.abort()
```

- Do not rely on load order between navigation APIs and DOM lookups. Wait for the element or run the query after the DOM/document is ready.
- Keep secrets in the server boundary. Browser bundles, source maps and environment variables exposed to the client are public; never place credentials in client code.
- Use `Intl` for locale-aware number/date formatting instead of hand-built month names or decimal separators.
- Test browser behavior in the target browser; jsdom/happy-dom do not implement layout, navigation or every Web API.

## Review checklist

- Are runtime and module targets explicit, and does the code avoid APIs outside them?
- Are external data validated before use, and are `null`/`undefined`/`0`/`''` handled intentionally?
- Are async operations awaited, cancellable where needed and free of swallowed errors?
- Are collections copied before sorting or mutating, and are `Map`/`Set` used when keys are dynamic?
- Are DOM writes safe against injection and listeners cleaned up?
- Is shared state or side effect placed at the edge instead of hidden in module globals?
