import { afterEach, describe, expect, it, vi } from 'vitest'
import { poll, wait } from '../../src/retry'

describe('timers and abort cleanup', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('polls again after the interval and resolves the first value', async () => {
    vi.useFakeTimers()
    const read = vi
      .fn()
      .mockReturnValueOnce(undefined)
      .mockReturnValueOnce('ready')

    const pending = poll(read, { attempts: 3, intervalMs: 250 })

    expect(read).toHaveBeenCalledTimes(1)
    expect(vi.getTimerCount()).toBe(1)

    await vi.advanceTimersByTimeAsync(250)

    await expect(pending).resolves.toBe('ready')
    expect(read).toHaveBeenCalledTimes(2)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('throws after the bounded number of attempts', async () => {
    vi.useFakeTimers()
    const read = vi.fn(() => undefined)
    const pending = poll(read, { attempts: 2, intervalMs: 100 })
    const rejection = expect(pending).rejects.toThrow(
      'No value after 2 attempts',
    )

    await vi.advanceTimersByTimeAsync(100)

    await rejection
    expect(read).toHaveBeenCalledTimes(2)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('clears a pending timer and rejects with the abort reason', async () => {
    vi.useFakeTimers()
    const controller = new AbortController()
    const pending = wait(60_000, controller.signal)
    const rejection = expect(pending).rejects.toThrow('cancelled')

    expect(vi.getTimerCount()).toBe(1)
    controller.abort(new Error('cancelled'))

    await rejection
    expect(vi.getTimerCount()).toBe(0)
  })

  it('rejects before creating a timer when already aborted', async () => {
    vi.useFakeTimers()
    const controller = new AbortController()
    controller.abort(new Error('already cancelled'))

    await expect(wait(100, controller.signal)).rejects.toThrow(
      'already cancelled',
    )
    expect(vi.getTimerCount()).toBe(0)
  })
})
