import { beforeEach, describe, expect, it, vi } from 'vitest'
import { notifyStatus } from '../../src/notify'
import { send } from '../../src/transport'

vi.mock('../../src/transport', () => ({ send: vi.fn() }))

const sendMock = vi.mocked(send)

describe('notifyStatus', () => {
  beforeEach(() => {
    sendMock.mockReset()
  })

  it('forwards the payload and signal to the transport', async () => {
    sendMock.mockResolvedValue({ ok: true })
    const controller = new AbortController()

    await notifyStatus({ title: 'Deploy', state: 'ready' }, controller.signal)

    expect(sendMock).toHaveBeenCalledTimes(1)
    expect(sendMock).toHaveBeenCalledWith(
      '/status',
      { title: 'Deploy', state: 'ready' },
      controller.signal,
    )
  })

  it('rejects when the transport returns an error status', async () => {
    sendMock.mockResolvedValue({ ok: false, status: 503 })

    await expect(
      notifyStatus(
        { title: 'Deploy', state: 'error' },
        new AbortController().signal,
      ),
    ).rejects.toThrow('Status update failed with 503')
  })
})
