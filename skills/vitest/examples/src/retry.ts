export interface PollOptions {
  attempts: number
  intervalMs: number
  signal?: AbortSignal
}

export function wait(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(signal.reason)
  }

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)

    const onAbort = () => {
      clearTimeout(timer)
      reject(signal?.reason)
    }

    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

export async function poll<T>(
  read: () => T | undefined,
  { attempts, intervalMs, signal }: PollOptions,
): Promise<T> {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new RangeError('attempts must be a positive integer')
  }

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    signal?.throwIfAborted()
    const value = read()
    if (value !== undefined) {
      return value
    }
    if (attempt < attempts) {
      await wait(intervalMs, signal)
    }
  }

  throw new Error(`No value after ${attempts} attempts`)
}
