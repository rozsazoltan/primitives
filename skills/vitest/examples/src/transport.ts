export type SendResult =
  | { ok: true }
  | { ok: false; status: number }

export async function send(
  endpoint: string,
  payload: unknown,
  signal: AbortSignal,
): Promise<SendResult> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })

  return response.ok
    ? { ok: true }
    : { ok: false, status: response.status }
}
