import type { OxlintConfig } from 'oxlint'

export const reactRules: OxlintConfig = {
  plugins: ['react', 'react-perf'],
  rules: {
    'react/jsx-boolean-value': ['error', 'always'],
    'react/jsx-pascal-case': ['error', { allowNamespace: true }],
    'react/jsx-key': 'error',
    'react/jsx-no-duplicate-props': 'error',
    'react/jsx-curly-brace-presence': [
      'error',
      { props: 'never', children: 'never', propElementValues: 'always' },
    ],
    'react/function-component-definition': 'error',
    'react/no-array-index-key': 'warn',
    'react/set-state-in-effect': 'off',
  },
}
