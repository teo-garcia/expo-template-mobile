import shared from '@teo-garcia/eslint-config-shared'
import sharedReactNative from '@teo-garcia/eslint-config-shared/react-native'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  ...shared,
  ...sharedReactNative,
  { rules: { 'no-console': 'error' } },
  {
    ignores: [
      '.expo/**',
      'android/**',
      'ios/**',
      'dist/**',
      'node_modules/**',
      // Babel requires a CommonJS config.
      'babel.config.js',
    ],
  },
])
