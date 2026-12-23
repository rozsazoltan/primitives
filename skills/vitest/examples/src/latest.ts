export type Task<T> = (signal: AbortSignal) => Promise<T>

export function createLatest<T>() {
  let active: AbortController | undefined
  let revision = 0

  return {
    async run(task: Task<T>): Promise<T | undefined> {
      active?.abort(new Error('superseded'))
      const controller = new AbortController()
      active = controller
      const current = ++revision

      try {
        const value = await task(controller.signal)
        return current === revision && !controller.signal.aborted
          ? value
          : undefined
      } finally {
        if (active === controller) {
          active = undefined
        }
      }
    },
    dispose() {
      revision += 1
      active?.abort(new Error('disposed'))
      active = undefined
    },
  }
}
