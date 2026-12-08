import config from '@antfu/eslint-config'

export default config(
  {
    ignores: ['demo/**', 'scripts/fixtures/**'],
  },
  {
    files: ['test/**/*.ts'],
    rules: {
      // Tests run with Node's built-in test runner, not Vitest
      'test/no-import-node-test': 'off',
    },
  },
)
