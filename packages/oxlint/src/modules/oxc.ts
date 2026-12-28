import type { OxlintConfig } from 'oxlint'

export const oxcRules: OxlintConfig = {
  plugins: ['oxc'],
  rules: {
    'oxc/no-const-enum': 'error',
  },
}
