# Tests, assertions, mocks, timers and async cleanup

Use this guide for test bodies: what to assert, how to isolate dependencies and time, and how to stop async work. Official references: [Writing Tests](https://vitest.dev/guide/learn/writing-tests), [Async](https://vitest.dev/guide/learn/async), [Test Context](https://vitest.dev/guide/test-context), [Functions](https://vitest.dev/guide/mocking/functions), [Modules](https://vitest.dev/guide/mocking/modules), [Requests](https://vitest.dev/guide/mocking/requests), [Timers](https://vitest.dev/guide/mocking/timers), [Wait For](https://vitest.dev/guide/recipes/wait-for), and [Cancellable Resources](https://vitest.dev/guide/recipes/cancellable).

## Write behavior-led tests

- Test the public contract: inputs, return values, emitted events, rendered output, errors and observable side effects. Do not assert private fields or mirror the implementation line by line.
- Use one behavior and one failure reason per test. Arrange, act, assert; name the test after the behavior, not the function name alone.
- Cover the highest-risk negative cases: invalid input, empty or boundary data, denied access, timeout, abort, race and dependency failure.
- Prefer deterministic adapters over mocks when an in-memory implementation is small and reliable. Mock slow or unpredictable boundaries, not the unit under test.
- Follow the existing test layout and naming convention. Remove only mocks, fixtures and generated files owned by the change.

## Assert on values and failures

- Use `expect` and the most specific matcher: `toBe` for identity, `toEqual` for values, `toMatchObject` for a subset, `toHaveBeenCalledWith` for call arguments, and `toThrow` for an expected error.
- Always `await` `.resolves`, `.rejects`, `expect.poll` and browser async assertions. Vitest 5 fails unawaited asynchronous assertions instead of only warning.
- Assert error type or message context, not merely "it threw". Do not use `toThrow("")` as a broad check in Vitest 5; it matches any error message.
- Use `expect.hasAssertions()` or `expect.assertions(n)` only where a callback, loop or branch might skip assertions. For the whole project, configure `test.expect.requireAssertions` instead of repeating it.
- Use `toMatchObject` and `expect.objectContaining` selectively; overly loose asymmetric matchers hide missing fields and changed contracts.

```ts
import { expect, test, vi } from 'vitest'
import { notifyStatus } from '../src/notify'
import { send } from '../src/transport'

vi.mock('../src/transport', () => ({ send: vi.fn() }))

test('rejects a non-success response with its status', async () => {
  vi.mocked(send).mockResolvedValue({ ok: false, status: 503 })
  const signal = new AbortController().signal

  await expect(
    notifyStatus({ title: 'Deploy', state: 'error' }, signal),
  ).rejects.toThrow('503')
  expect(send).toHaveBeenCalledWith(
    '/status',
    { title: 'Deploy', state: 'error' },
    signal,
  )
})
```

The mock replaces the transport at the module boundary and leaves the code under test real. The bundled example demonstrates the same pattern; prefer injecting a simple adapter when the function already accepts one.

## Wait for conditions, not wall-clock time

- Do not add raw `setTimeout` sleeps to "let things settle". Wait for the actual observable state.
- Use `expect.poll(callback, options)` when waiting for an assertion to pass, `vi.waitFor(callback, options)` when retrying work that may throw, and `vi.waitUntil(callback, options)` for a falsy lookup that should fail immediately on an unexpected error.
- Pass bounded `{ timeout, interval }` values. Defaults are a 1000 ms timeout and 50 ms interval; raise them only for a documented slower condition.
- With fake timers active, `expect.poll`, `vi.waitFor`, `vi.waitUntil` and browser async actions advance fake time while they retry. Do not combine them with manual timer advancement unless the test needs both.
- In browser mode, prefer locators and `expect.element` over polling DOM queries manually.

## Mock at boundaries and restore state

- Use `vi.fn()` for a fake dependency and `vi.spyOn(object, 'method')` to observe or override a real method. Keep the assertion on behavior and on the narrow call contract.
- Put `vi.mock(...)` declarations at the top level of the module. Vitest 5 throws if `vi.mock`, `vi.unmock` or `vi.hoisted` is called inside a function, block or test.
- Use the factory form when the original module must never load. Return only exports the code needs; mock each function with `vi.fn()` if calls must be tracked. With `vi.mock(import('./module'), async (importOriginal) => ...)`, `importOriginal` is async and must be awaited.
- Use `vi.doMock` or `vi.doUnmock` for a non-hoisted mock during a test. `vi.mocked(fn)` is a type helper; it does not create a mock.
- Vitest 5 sets `clearMocks: true` by default: call history is cleared before each test, but implementations stay intact. Set `restoreMocks`, `unstubGlobals` and `unstubEnvs` deliberately when tests replace real behavior.
- In browser mode, module namespaces are sealed native ESM. `vi.spyOn` on an imported module export fails; use `vi.mock('./module.js', { spy: true })` to spy on exports instead.
- Mock HTTP at the boundary. Prefer injecting a small client or using Mock Service Worker (MSW) with `setupServer` in a setup file, `onUnhandledRequest: 'error'`, and `server.resetHandlers()` after each test. Do not silently pass unmatched requests.
- Never put real credentials in fixtures, setup files, mocks, logs or committed snapshots.

## Control timers and abort long work

```ts
import { afterEach, expect, test, vi } from 'vitest'
import { wait } from '../src/retry'

afterEach(() => {
  vi.useRealTimers()
})

test('aborting clears the pending timer', async () => {
  vi.useFakeTimers()
  const controller = new AbortController()
  const pending = wait(60_000, controller.signal)
  const rejection = expect(pending).rejects.toThrow('cancelled')

  expect(vi.getTimerCount()).toBe(1)
  controller.abort(new Error('cancelled'))
  await rejection
  expect(vi.getTimerCount()).toBe(0)
})
```

- Enable fake timers with `vi.useFakeTimers()` and restore real timers in `afterEach` even when a test fails.
- Prefer async advancement such as `await vi.advanceTimersByTimeAsync(ms)` and `await vi.runAllTimersAsync()` when timer callbacks schedule promises. Assert the resulting state, and check `vi.getTimerCount()` after cleanup paths.
- Configure `fakeTimers.toFake` or `toNotFake` only for the APIs the code uses. Vitest 5 also fakes `Temporal` when available; be explicit if that matters.
- Give functions an `AbortSignal` and forward it through delays, fetches, streams, workers and listeners. On abort, remove listeners, clear timers and stop polling. Test both pre-aborted input and abort during a pending operation.
- Use the test context's `{ signal }` for resources that may outlive a failed or timed-out test: `test('loads', async ({ signal }) => fetch(url, { signal }))`. Vitest aborts it on timeout, bail or interrupt.
- Use `try/finally` or an `afterEach` hook for servers, temp directories, database transactions, workers and files. Do not rely on the test body reaching its last line.
- Bound test and hook time with explicit `testTimeout` and `hookTimeout` only where work justifies it. A timeout should fail the test, not leave its resource running.

## Diagnostic habits

- Re-run one failing file with the same environment and flags before changing code.
- Failures from timers often need a pending-timer count, a fake-clock assertion or a listener-leak check; do not add retries to mask them.
- A passing assertion on a stale result is a test bug. Resolve promises in both orders when a "latest request wins" race matters, and assert that superseded work is ignored or aborted.
- Remove console noise before finishing; keep one clear assertion message if the project uses them.
