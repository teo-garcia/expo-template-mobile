import { useQuery } from '@tanstack/react-query'

import { API_BASE_URL } from '~/lib/api/client'
import {
  healthQueryKey,
  type HealthResponse,
  parseHealthResponse,
} from '~/lib/health'

// A hung connection must surface as unreachable instead of checking forever.
export const HEALTH_TIMEOUT_MS = 5000

// The backend contract answers 503 with a full readiness report when it is
// degraded or down, so that body is the health state, not a transport error.
async function fetchHealth(): Promise<HealthResponse> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS)

  try {
    const response = await fetch(new URL('/health', API_BASE_URL).toString(), {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })

    if (!response.ok && response.status !== 503) {
      throw new Error(`Health check failed: ${response.status}`)
    }

    return parseHealthResponse(await response.json())
  } finally {
    clearTimeout(timeout)
  }
}

export function useHealth() {
  return useQuery({
    queryKey: healthQueryKey,
    queryFn: fetchHealth,
    refetchInterval: 30_000,
    retry: 1,
    retryDelay: 1000,
  })
}
