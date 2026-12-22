import { HealthStatus } from '~/features/health/health-status'
import { render, screen, waitFor } from '~/lib/test/render'

const mockFetch = jest.fn()
globalThis.fetch = mockFetch

const respond = (status: number, body: unknown) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
})

describe('HealthStatus', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('exposes the pending state until the first response', async () => {
    mockFetch.mockResolvedValueOnce(respond(200, { status: 'ok' }))

    render(<HealthStatus />)

    expect(screen.getByTestId('health-status')).toHaveProp(
      'accessibilityLabel',
      'API status: CHECKING'
    )
    await waitFor(() =>
      expect(screen.getByTestId('health-status')).toHaveProp(
        'accessibilityLabel',
        'API status: OK'
      )
    )
  })

  it('exposes a degraded backend reported with 503', async () => {
    mockFetch.mockResolvedValueOnce(respond(503, { status: 'degraded' }))

    render(<HealthStatus />)

    await waitFor(() =>
      expect(screen.getByTestId('health-status')).toHaveProp(
        'accessibilityLabel',
        'API status: DEGRADED'
      )
    )
  })

  it('exposes an unreachable backend', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'))

    render(<HealthStatus />)

    await waitFor(
      () =>
        expect(screen.getByTestId('health-status')).toHaveProp(
          'accessibilityLabel',
          'API status: UNREACHABLE'
        ),
      { timeout: 3000 }
    )
  })
})
