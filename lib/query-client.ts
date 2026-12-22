import {
  QueryCache,
  QueryClient,
  type QueryClientConfig,
} from '@tanstack/react-query'

import { healthQueryKey, healthStatus } from '~/lib/health'
import { createHealthLogger } from '~/lib/health-logger'

export const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 2,
      staleTime: 60 * 1000,
    },
    mutations: {
      retry: 0,
    },
  },
}

export function createQueryClient(config = queryClientConfig) {
  const logHealth = createHealthLogger()
  // One settled result per poll, independent of retries and observer count.
  const queryCache = new QueryCache({
    onSettled(data, _error, { queryKey, state }) {
      if (queryKey.length === 1 && queryKey[0] === healthQueryKey[0]) {
        const status =
          state.status === 'success' ? healthStatus(data) : undefined
        logHealth(status ?? 'unreachable')
      }
    },
  })
  return new QueryClient({ ...config, queryCache })
}

export const queryClient = createQueryClient()
