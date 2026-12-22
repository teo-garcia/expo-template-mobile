import assert from 'node:assert/strict'
import { test } from 'node:test'

import { ESLint } from 'eslint'

test('application code rejects direct console diagnostics', async () => {
  const [result] = await new ESLint().lintText("console.warn('fixture')", {
    filePath: 'features/health/use-health.ts',
  })
  assert.ok(
    result.messages.some(
      ({ ruleId, severity }) => ruleId === 'no-console' && severity === 2
    )
  )
})
