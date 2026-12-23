import { describe, expect, it } from 'vitest'
import { createLatest } from '../../src/latest'

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((resolvePromise) => {
    resolve = resolvePromise
  })
  return { promise, resolve }
}

describe('createLatest', () => {
  it('aborts the previous request and ignores its late result', async () => {
    const latest = createLatest<string>()
    const first = deferred<string>()
    const second = deferred<string>()
    let firstSignal: AbortSignal | undefined

    const firstRun = latest.run((signal) => {
      firstSignal = signal
      return first.promise
    })
    const secondRun = latest.run(() => second.promise)

    expect(firstSignal?.aborted).toBe(true)

    second.resolve('new')
    await expect(secondRun).resolves.toBe('new')

    first.resolve('old')
    await expect(firstRun).resolves.toBeUndefined()
  })

  it('aborts pending work on dispose and ignores late completion', async () => {
    const latest = createLatest<string>()
    const request = deferred<string>()
    let signal: AbortSignal | undefined

    const run = latest.run((taskSignal) => {
      signal = taskSignal
      return request.promise
    })

    latest.dispose()

    expect(signal?.aborted).toBe(true)
    request.resolve('late')
    await expect(run).resolves.toBeUndefined()
  })
})
