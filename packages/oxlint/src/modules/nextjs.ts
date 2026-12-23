import type { OxlintConfig } from 'oxlint'

export const nextjsRules: OxlintConfig = {
  plugins: ['nextjs'],
  rules: {
    'nextjs/no-duplicate-head': 'error',
    'nextjs/no-page-custom-font': 'error',
    'nextjs/no-css-tags': 'error',
    'nextjs/no-document-import-in-page': 'error',
    'nextjs/no-script-component-in-head': 'error',
    'nextjs/no-unwanted-polyfillio': 'error',
  },
}
