import loglevel from 'loglevel'

import { HEALTH_TIMEOUT_MS, useHealth } from '~/features/health/use-health'
import { act, createWrapper, renderHook, waitFor } from '~/lib/test/render'

// Errors surface after one retry (1s delay), as the hook configures.
const ERROR_TIMEOUT_MS = 3000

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

  it('logs only settled changes across observers, polls, a retry and recovery', async () => {
    const logger = loglevel.getLogger('health')
    const info = jest.spyOn(logger, 'info').mockImplementation(() => {})
    const warn = jest.spyOn(logger, 'warn').mockImplementation(() => {})
    const healthy = respond(200, { status: 'ok', version: 'private' })
    const outage = new Error('https://private.example/?secret=private')
    mockFetch
      .mockResolvedValueOnce(healthy)
      .mockResolvedValueOnce(healthy)
      .mockRejectedValueOnce(outage)
      .mockResolvedValueOnce(healthy)
      .mockRejectedValueOnce(outage)
      .mockRejectedValueOnce(outage)
      .mockResolvedValueOnce(respond(200, { status: 'private' }))
      .mockResolvedValueOnce(respond(200, { status: 'private' }))
      .mockResolvedValueOnce(healthy)
      .mockResolvedValueOnce(respond(503, { status: 'degraded' }))
      .mockResolvedValueOnce(respond(503, { status: 'down' }))
      .mockResolvedValueOnce(healthy)

    jest.useFakeTimers()
    try {
      renderHook(() => [useHealth(), useHealth()], { wrapper: createWrapper() })
      const advance = (ms: number) =>
        act(() => jest.advanceTimersByTimeAsync(ms))
      // Three polls, including a successful retry on the second.
      await advance(3 * 30_000 + 1000)
      expect(info).toHaveBeenCalledTimes(1)
      expect(warn).not.toHaveBeenCalled()
      await advance(1000)
      expect(warn).toHaveBeenCalledTimes(1)
      // Another failed poll and retry, recovery, degraded, down, then OK.
      await advance(5 * 30_000 + 1000)

      expect(mockFetch).toHaveBeenCalledTimes(12)
      const record = (
        level: string,
        status: string,
        previous: string | null
      ) => [
        {
          timestamp: expect.any(String),
          level,
          msg: 'health_transition',
          status,
          previous,
        },
      ]
      const parse = (args: unknown[]) =>
        args.map((arg) => JSON.parse(String(arg)))
      expect(info.mock.calls.map(parse)).toEqual([
        record('info', 'ok', null),
        record('info', 'ok', 'unreachable'),
        record('info', 'ok', 'down'),
      ])
      expect(warn.mock.calls.map(parse)).toEqual([
        record('warn', 'unreachable', 'ok'),
        record('warn', 'degraded', 'ok'),
        record('warn', 'down', 'degraded'),
      ])
    } finally {
      jest.useRealTimers()
      jest.restoreAllMocks()
    }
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

    await waitFor(() => expect(result.current.isError).toBe(true), {
      timeout: ERROR_TIMEOUT_MS,
    })
  })

  it('returns error state for an invalid health body', async () => {
    mockFetch.mockResolvedValueOnce(respond(200, { status: 'healthy' }))

    const { result } = renderUseHealth()

    await waitFor(() => expect(result.current.isError).toBe(true), {
      timeout: ERROR_TIMEOUT_MS,
    })
  })

  it('gives up on a hung request after the timeout', async () => {
    jest.useFakeTimers()
    let aborted = false
    mockFetch.mockImplementation(
      (_url: string, init: RequestInit) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener('abort', () => {
            aborted = true
            reject(new Error('Aborted'))
          })
        })
    )

    try {
      const { result } = renderUseHealth()

      // First attempt times out, one retry after 1s, which also times out.
      await act(() =>
        jest.advanceTimersByTimeAsync(HEALTH_TIMEOUT_MS * 2 + 1000)
      )

      expect(aborted).toBe(true)
      await waitFor(() => expect(result.current.isError).toBe(true))
    } finally {
      jest.useRealTimers()
    }
  })

  it('returns error state when fetch fails', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'))

    const { result } = renderUseHealth()

    await waitFor(() => expect(result.current.isError).toBe(true), {
      timeout: ERROR_TIMEOUT_MS,
    })
  })
})
