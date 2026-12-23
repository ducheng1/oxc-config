import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['./src/index.ts'],
  dts: true,
  deps: {
    neverBundle: [
      '@astrojs/compiler-rs',
      'prettier-plugin-marko',
      '@zackad/prettier-plugin-twig',
      '@prettier/plugin-pug',
      '@shopify/prettier-plugin-liquid',
    ],
  },
})
