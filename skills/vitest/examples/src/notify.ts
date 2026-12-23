import { send } from './transport'

export interface StatusUpdate {
  title: string
  state: 'ready' | 'error'
}

export async function notifyStatus(
  update: StatusUpdate,
  signal: AbortSignal,
): Promise<void> {
  const result = await send('/status', update, signal)
  if (!result.ok) {
    throw new Error(`Status update failed with ${result.status}`)
  }
}
