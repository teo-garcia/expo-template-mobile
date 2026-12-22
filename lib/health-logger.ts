import loglevel from 'loglevel'

import type { HealthStatus } from '~/lib/health'

const logger = loglevel.getLogger('health')
logger.setLevel('info', false)

type State = HealthStatus | 'unreachable'

export function createHealthLogger() {
  let previous: State | null = null
  return (status: State) => {
    if (status === previous) return
    const level = status === 'ok' ? 'info' : 'warn'
    try {
      logger[level](
        JSON.stringify({
          timestamp: new Date().toISOString(),
          level,
          msg: 'health_transition',
          previous,
          status,
        })
      )
    } catch {
      // Diagnostics must never turn a successful poll into a failed query.
    }
    previous = status
  }
}
