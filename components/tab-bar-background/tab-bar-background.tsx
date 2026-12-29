import { BlurView } from 'expo-blur'
import { Platform, StyleSheet, View } from 'react-native'

import { Colors } from '~/lib/constants/colors'
import { useColorScheme } from '~/lib/hooks/use-color-scheme'

/**
 * Tab bar background: iOS uses a native blur effect, Android/web use a solid themed background.
 */
export default function TabBarBackground() {
  const scheme = useColorScheme()
  if (Platform.OS === 'ios') {
    return (
      <BlurView
        tint='systemChromeMaterial'
        intensity={80}
        style={StyleSheet.absoluteFill}
      />
    )
  }

  return (
    <View
      style={[
        StyleSheet.absoluteFill,
        { backgroundColor: Colors[scheme].background },
      ]}
    />
  )
}
