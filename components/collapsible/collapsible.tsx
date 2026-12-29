import Feather from '@expo/vector-icons/Feather'
import { PropsWithChildren, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import { Colors } from '~/lib/constants/colors'
import { useColorScheme } from '~/lib/hooks/use-color-scheme'

export function Collapsible({
  children,
  title,
}: PropsWithChildren<{ title: string }>) {
  const [isOpen, setIsOpen] = useState(false)
  const theme = useColorScheme()

  return (
    <View>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setIsOpen((value) => !value)}
        activeOpacity={0.8}
        accessibilityRole='button'
        accessibilityLabel={title}
        accessibilityState={{ expanded: isOpen }}
      >
        <Feather
          name='chevron-right'
          accessibilityElementsHidden
          importantForAccessibility='no-hide-descendants'
          aria-hidden
          size={18}
          color={Colors[theme].icon}
          style={{ transform: [{ rotate: isOpen ? '90deg' : '0deg' }] }}
        />
        <Text style={[styles.title, { color: Colors[theme].text }]}>
          {title}
        </Text>
      </TouchableOpacity>
      {isOpen && <View style={styles.body}>{children}</View>}
    </View>
  )
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  title: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  body: { marginTop: 6, marginLeft: 24 },
})
