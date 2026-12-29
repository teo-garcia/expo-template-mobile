import { useState } from 'react'
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { useHealth } from '~/features/health/use-health'
import { Colors } from '~/lib/constants/colors'
import { useColorScheme } from '~/lib/hooks/use-color-scheme'

const HEALTH_STATUS_COLOR: Record<string, string> = {
  degraded: '#eab308',
  down: '#ef4444',
  ok: '#22c55e',
}

export function HealthStatus() {
  const palette = Colors[useColorScheme()]
  const { data, isPending, isError } = useHealth()
  const [expanded, setExpanded] = useState(false)

  const statusLabel = isPending
    ? 'CHECKING'
    : isError || !data
      ? 'UNREACHABLE'
      : data.status.toUpperCase()
  const dotColor = HEALTH_STATUS_COLOR[data?.status ?? 'down'] ?? '#687076'

  return (
    <Pressable
      testID='health-status'
      accessibilityLabel={`API status: ${statusLabel}`}
      accessibilityLiveRegion='polite'
      accessibilityRole='button'
      accessibilityState={{ expanded }}
      onPress={() => setExpanded((value) => !value)}
      style={[
        styles.badge,
        { backgroundColor: palette.surface, borderColor: palette.border },
      ]}
    >
      {isPending ? (
        <ActivityIndicator size='small' />
      ) : (
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
      )}
      {expanded ? (
        <Text style={[styles.label, { color: palette.text }]}>
          {statusLabel}
        </Text>
      ) : null}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    left: 16,
    top: 64,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    padding: 6,
  },
  dot: { height: 10, width: 10, borderRadius: 5 },
  label: {
    marginLeft: 8,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
})
