import type { OxlintConfig } from 'oxlint'

export const promiseRules: OxlintConfig = {
  plugins: ['promise'],
  rules: {
    'promise/param-names': 'error',
    'promise/no-multiple-resolved': 'error',
    'promise/valid-params': 'error',
    'promise/prefer-await-to-callbacks': 'error',
    'promise/prefer-await-to-then': 'error',
  },
}
