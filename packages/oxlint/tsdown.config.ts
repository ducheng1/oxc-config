import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    'index': './src/index.ts',
    'defineConfig': './src/defineConfig.ts',
    'e18e-plugin': './src/plugins/e18e-plugin.ts',
  },
  dts: true,
  shims: true,
  exports: true,
  deps: {
    alwaysBundle: ['@e18e/eslint-plugin'],
  },
})
