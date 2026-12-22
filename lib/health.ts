export type HealthStatus = 'ok' | 'degraded' | 'down'

export interface HealthResponse {
  checks?: Record<string, string>
  status: HealthStatus
  timestamp?: string
  version?: string
}

export const healthQueryKey = ['health'] as const

export function healthStatus(value: unknown): HealthStatus | undefined {
  const status = isRecord(value) ? value['status'] : undefined
  return status === 'ok' || status === 'degraded' || status === 'down'
    ? status
    : undefined
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

export const parseHealthResponse = (value: unknown): HealthResponse => {
  if (!isRecord(value)) {
    throw new TypeError('Health response must be an object')
  }

  const status = healthStatus(value)
  if (!status) {
    throw new TypeError('Health response status is invalid')
  }

  const timestamp =
    typeof value['timestamp'] === 'string' ? value['timestamp'] : undefined
  const version =
    typeof value['version'] === 'string' ? value['version'] : undefined
  const checksValue = value['checks']

  if (checksValue != undefined && !isRecord(checksValue)) {
    throw new TypeError('Health response checks must be an object')
  }

  const checks =
    checksValue == undefined
      ? undefined
      : Object.fromEntries(
          Object.entries(checksValue).map(([key, item]) => {
            if (typeof item === 'string') {
              return [key, item]
            }

            throw new TypeError(
              `Health response check "${key}" must be a string`
            )
          })
        )

  const response: HealthResponse = { status }

  if (checks !== undefined) {
    response.checks = checks
  }

  if (timestamp !== undefined) {
    response.timestamp = timestamp
  }

  if (version !== undefined) {
    response.version = version
  }

  return response
}
