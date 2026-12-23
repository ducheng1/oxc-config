import type { OxlintConfig } from 'oxlint'

export const vueRules: OxlintConfig = {
  plugins: ['vue'],
  rules: {
    'vue/component-definition-name-casing': ['error', 'PascalCase'],
    'vue/define-emits-declaration': ['error', 'type-literal'],
    'vue/define-props-declaration': ['error', 'type-based'],
    'vue/next-tick-style': ['error', 'promise'],
    'vue/no-async-in-computed-properties': 'error',
    'vue/prop-name-casing': ['error', 'camelCase'],
    'vue/prefer-import-from-vue': 'error',
    'vue/valid-next-tick': 'error',
    'vue/valid-define-props': 'error',
    'vue/valid-define-emits': 'error',
    'vue/valid-define-options': 'error',
    'vue/no-this-in-before-route-enter': 'error',
    'vue/no-watch-after-await': 'error',
    'vue/no-side-effects-in-computed-properties': 'error',
    'vue/no-reserved-keys': 'error',
    'vue/no-reserved-props': 'error',
    'vue/no-reserved-component-names': [
      'error',
      {
        disallowVue3BuiltInComponents: true,
        disallowVueBuiltInComponents: true,
        htmlElementCaseSensitive: true,
      },
    ],
  },
}
