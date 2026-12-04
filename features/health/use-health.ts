import { useQuery } from '@tanstack/react-query'

import { API_BASE_URL } from '~/lib/api/client'
import { type HealthResponse, parseHealthResponse } from '~/lib/health'

// The backend contract answers 503 with a full readiness report when it is
// degraded or down, so that body is the health state, not a transport error.
async function fetchHealth(): Promise<HealthResponse> {
  const response = await fetch(new URL('/health', API_BASE_URL).toString(), {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok && response.status !== 503) {
    throw new Error(`Health check failed: ${response.status}`)
  }

  return parseHealthResponse(await response.json())
}

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: fetchHealth,
    refetchInterval: 30_000,
  })
}
