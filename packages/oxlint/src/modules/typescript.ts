import type { OxlintConfig } from 'oxlint'

export const typescriptRules: OxlintConfig = {
  plugins: ['typescript'],
  rules: {
    'typescript/ban-ts-comment': [
      'error',
      {
        'ts-expect-error': false,
        'ts-ignore': 'allow-with-description',
      },
    ],
    'typescript/consistent-type-imports': [
      'error',
      {
        prefer: 'type-imports',
      },
    ],
    'typescript/method-signature-style': ['error', 'property'],
    'typescript/no-duplicate-enum-values': 'error',
    'typescript/no-extra-non-null-assertion': 'error',
    'typescript/no-inferrable-types': [
      'error',
      {
        ignoreParameters: true,
      },
    ],
    'typescript/no-misused-new': 'error',
    'typescript/no-namespace': 'error',
    'typescript/no-non-null-asserted-optional-chain': 'error',
    'typescript/no-unsafe-function-type': 'error',
    'typescript/no-wrapper-object-types': 'error',
    'typescript/prefer-as-const': 'error',
    'typescript/prefer-for-of': 'warn',
    'typescript/triple-slash-reference': 'error',
    'typescript/no-this-alias': 'error',
    'typescript/no-unnecessary-type-constraint': 'error',
    'typescript/no-unsafe-type-assertion': 'off',
    'typescript/prefer-literal-enum-member': 'error',
    'typescript/prefer-namespace-keyword': 'error',
    'typescript/non-nullable-type-assertion-style': 'off',
    'typescript/no-misused-spread': 'off',
    'typescript/no-floating-promises': 'off',
    'typescript/unbound-method': 'off',
    'typescript/no-base-to-string': 'off',
    'typescript/no-redundant-type-constituents': 'off',
  },
}
