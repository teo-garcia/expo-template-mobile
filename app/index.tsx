import Feather from '@expo/vector-icons/Feather'
import { Dimensions, StyleSheet, View } from 'react-native'

import { Colors } from '~/lib/constants/colors'
import { useColorScheme } from '~/lib/hooks/use-color-scheme'

const ICON_SIZE = Math.round(Dimensions.get('window').width * 0.55)

export default function HomeScreen() {
  const scheme = useColorScheme()

  return (
    <View
      style={[styles.container, { backgroundColor: Colors[scheme].background }]}
    >
      <Feather
        name='zap'
        accessibilityElementsHidden
        importantForAccessibility='no-hide-descendants'
        aria-hidden
        size={ICON_SIZE}
        color={Colors[scheme].text}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
})
