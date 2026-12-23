import { ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import type { TaskStatus } from '../types/task'

export interface CaptureScope {
  tenantId: string
  userId: string
}

export interface PendingCapture {
  clientId: string
  taskId: number
  status: TaskStatus
}

export interface AcceptedCapture extends PendingCapture {
  acceptedAt: number
}

export interface CaptureStorage {
  getItem(key: string): Promise<string | null>
  setItem(key: string, value: string): Promise<void>
}

interface CaptureState {
  pending: PendingCapture[]
  accepted: AcceptedCapture[]
}

function isTaskStatus(value: unknown): value is TaskStatus {
  return value === 'todo' || value === 'doing' || value === 'done'
}

function isPendingCapture(value: unknown): value is PendingCapture {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return typeof item.clientId === 'string'
    && typeof item.taskId === 'number'
    && isTaskStatus(item.status)
}

function isAcceptedCapture(value: unknown): value is AcceptedCapture {
  return isPendingCapture(value)
    && 'acceptedAt' in value
    && typeof value.acceptedAt === 'number'
}

function captureKey(scope: CaptureScope): string {
  const scopeId = `${encodeURIComponent(scope.tenantId)}:${encodeURIComponent(scope.userId)}`
  return `task-board:capture:${scopeId}`
}

function parseState(raw: string | null): CaptureState {
  if (!raw) return { pending: [], accepted: [] }
  try {
    const data: unknown = JSON.parse(raw)
    if (typeof data !== 'object' || data === null) return { pending: [], accepted: [] }
    const record = data as Record<string, unknown>
    return {
      pending: Array.isArray(record.pending) ? record.pending.filter(isPendingCapture) : [],
      accepted: Array.isArray(record.accepted) ? record.accepted.filter(isAcceptedCapture) : [],
    }
  } catch {
    return { pending: [], accepted: [] }
  }
}

// Illustrative only: stores synthetic task IDs and statuses. Use an approved durable,
// encrypted store for real records; never put names, tokens or task content here.
export function useOfflineCapture(
  scope: MaybeRefOrGetter<CaptureScope>,
  storage: CaptureStorage,
) {
  const pending = ref<PendingCapture[]>([])
  const accepted = ref<AcceptedCapture[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  let scopeVersion = 0
  let loadVersion = 0
  let writes: Promise<unknown> = Promise.resolve()

  function persist<T>(work: () => Promise<T>): Promise<T> {
    const result = writes.then(work)
    writes = result.then(() => undefined, () => undefined)
    return result
  }

  async function refresh(): Promise<void> {
    const version = scopeVersion
    const load = ++loadVersion
    const key = captureKey(toValue(scope))
    loading.value = true
    error.value = null
    try {
      const stored = parseState(await storage.getItem(key))
      if (version !== scopeVersion || load !== loadVersion) return
      pending.value = stored.pending
      accepted.value = stored.accepted
    } catch (cause) {
      if (version === scopeVersion && load === loadVersion) {
        error.value = cause instanceof Error ? cause.message : 'Unable to load offline captures'
      }
    } finally {
      if (version === scopeVersion && load === loadVersion) loading.value = false
    }
  }

  async function capture(taskId: number, status: TaskStatus): Promise<PendingCapture> {
    const version = scopeVersion
    const entry: PendingCapture = {
      clientId: crypto.randomUUID(),
      taskId,
      status,
    }
    return persist(async () => {
      if (version !== scopeVersion) throw new Error('Capture scope changed before save')
      const key = captureKey(toValue(scope))
      const next: CaptureState = {
        pending: [...pending.value, entry],
        accepted: accepted.value,
      }
      await storage.setItem(key, JSON.stringify(next))
      if (version !== scopeVersion) throw new Error('Capture scope changed before confirmation')
      pending.value = next.pending
      return entry
    })
  }

  async function accept(clientId: string): Promise<AcceptedCapture> {
    const version = scopeVersion
    return persist(async () => {
      if (version !== scopeVersion) throw new Error('Capture scope changed before acceptance')
      const item = pending.value.find(entry => entry.clientId === clientId)
      if (!item) throw new Error('Pending capture not found')
      const key = captureKey(toValue(scope))
      const acceptedEntry: AcceptedCapture = { ...item, acceptedAt: Date.now() }
      const next: CaptureState = {
        pending: pending.value.filter(entry => entry.clientId !== clientId),
        accepted: [...accepted.value, acceptedEntry],
      }
      await storage.setItem(key, JSON.stringify(next))
      if (version !== scopeVersion) {
        throw new Error('Capture scope changed before acceptance confirmation')
      }
      pending.value = next.pending
      accepted.value = next.accepted
      return acceptedEntry
    })
  }

  watch(
    () => {
      const current = toValue(scope)
      return `${current.tenantId}\u0000${current.userId}`
    },
    () => {
      scopeVersion += 1
      pending.value = []
      accepted.value = []
      error.value = null
      void refresh()
    },
    { immediate: true },
  )

  return { pending, accepted, loading, error, refresh, capture, accept }
}
