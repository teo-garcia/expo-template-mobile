import { useHealth } from '~/features/health/use-health'
import { createWrapper, renderHook, waitFor } from '~/lib/test/render'

const mockFetch = jest.fn()
globalThis.fetch = mockFetch

const respond = (status: number, body: unknown) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
})

const renderUseHealth = () =>
  renderHook(() => useHealth(), { wrapper: createWrapper() })

describe('useHealth', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('returns health data on success', async () => {
    mockFetch.mockResolvedValueOnce(
      respond(200, {
        status: 'ok',
        timestamp: '2026-03-15T00:00:00.000Z',
        version: '1.0.0',
      })
    )

    const { result } = renderUseHealth()

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data?.status).toBe('ok')
  })

  it.each(['degraded', 'down'] as const)(
    'reads a %s report from a 503 response',
    async (status) => {
      mockFetch.mockResolvedValueOnce(
        respond(503, { status, checks: { database: 'down', redis: 'up' } })
      )

      const { result } = renderUseHealth()

      await waitFor(() => expect(result.current.isSuccess).toBe(true))

      expect(result.current.data?.status).toBe(status)
    }
  )

  it('returns error state for other failure statuses', async () => {
    mockFetch.mockResolvedValueOnce(respond(500, { status: 'down' }))

    const { result } = renderUseHealth()

    await waitFor(() => expect(result.current.isError).toBe(true))
  })

  it('returns error state for an invalid health body', async () => {
    mockFetch.mockResolvedValueOnce(respond(200, { status: 'healthy' }))

    const { result } = renderUseHealth()

    await waitFor(() => expect(result.current.isError).toBe(true))
  })

  it('returns error state when fetch fails', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'))

    const { result } = renderUseHealth()

    await waitFor(() => expect(result.current.isError).toBe(true))
  })
})
