import Feather from '@expo/vector-icons/Feather'
import { Link } from 'expo-router'
import type { ReactNode } from 'react'
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { Colors } from '~/lib/constants/colors'
import { useColorScheme } from '~/lib/hooks/use-color-scheme'

type RouteStateVariant = 'error' | 'loading' | 'not-found'

interface RouteStateProperties {
  actions?: ReactNode
  description: string
  title: string
  variant: RouteStateVariant
}

export function RouteState(properties: Readonly<RouteStateProperties>) {
  const { actions, description, title, variant } = properties
  const scheme = useColorScheme()
  const color = Colors[scheme].icon
  const isLoading = variant === 'loading'

  return (
    <View
      accessibilityLiveRegion={isLoading ? 'polite' : undefined}
      style={[styles.container, { backgroundColor: Colors[scheme].background }]}
    >
      {isLoading ? (
        <ActivityIndicator
          accessibilityLabel='Loading'
          color={Colors[scheme].tint}
          size='large'
        />
      ) : (
        <Feather
          name={variant === 'error' ? 'alert-triangle' : 'search'}
          aria-hidden
          accessibilityElementsHidden
          color={color}
          importantForAccessibility='no-hide-descendants'
          size={80}
        />
      )}
      <View style={styles.copy}>
        <Text style={[styles.title, { color: Colors[scheme].text }]}>
          {title}
        </Text>
        <Text style={[styles.description, { color }]}>{description}</Text>
      </View>
      {actions ? <View style={styles.actions}>{actions}</View> : null}
    </View>
  )
}

export function RouteStateLink({
  children,
  href,
}: Readonly<{ children: ReactNode; href: '/' }>) {
  const scheme = useColorScheme()
  return (
    <Link
      accessibilityRole='link'
      style={[styles.action, { backgroundColor: Colors[scheme].text }]}
      href={href}
    >
      <Text style={[styles.label, { color: Colors[scheme].background }]}>
        {children}
      </Text>
    </Link>
  )
}

export function RouteStateButton({
  children,
  onPress,
}: Readonly<{ children: ReactNode; onPress: () => void }>) {
  const scheme = useColorScheme()

  return (
    <Pressable
      accessibilityRole='button'
      accessibilityLabel={typeof children === 'string' ? children : undefined}
      style={[
        styles.action,
        styles.button,
        { backgroundColor: Colors[scheme].text },
      ]}
      onPress={onPress}
    >
      <Feather
        name='refresh-cw'
        accessibilityElementsHidden
        importantForAccessibility='no-hide-descendants'
        aria-hidden
        color={Colors[scheme].background}
        size={16}
      />
      <Text style={[styles.label, { color: Colors[scheme].background }]}>
        {children}
      </Text>
    </Pressable>
  )
}

export function RouteLoadingState() {
  return (
    <RouteState
      description='Preparing the next screen with the latest data.'
      title='Loading'
      variant='loading'
    />
  )
}

export function RouteNotFoundState() {
  return (
    <RouteState
      actions={<RouteStateLink href='/'>Return home</RouteStateLink>}
      description='The screen you are looking for does not exist.'
      title='Screen not found'
      variant='not-found'
    />
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
    paddingHorizontal: 24,
    paddingVertical: 64,
  },
  copy: { maxWidth: 576, alignItems: 'center', gap: 12 },
  title: {
    textAlign: 'center',
    fontSize: 40,
    fontWeight: '600',
    lineHeight: 48,
  },
  description: { textAlign: 'center', fontSize: 16, lineHeight: 28 },
  actions: { alignItems: 'center', gap: 12 },
  action: { borderRadius: 6, paddingHorizontal: 16, paddingVertical: 12 },
  button: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '500' },
})
