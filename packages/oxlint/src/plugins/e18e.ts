import * as path from 'node:path'
import { pathToFileURL } from 'node:url'

import type { OxlintConfig } from 'oxlint'

import { getPackageDir } from '../utils/projectRoot'

// Oxlint resolves JS plugin specifiers relative to the user's config file, so
// point it at the bundled plugin inside this package instead.
const e18ePluginSpecifier = pathToFileURL(
  path.join(getPackageDir(), 'dist', 'e18e-plugin.mjs'),
).href

export const e18eRules: OxlintConfig = {
  jsPlugins: [
    {
      name: 'e18e',
      specifier: e18ePluginSpecifier,
    },
  ],
  rules: {
    // modernization
    'e18e/prefer-array-at': 'error',
    'e18e/prefer-includes': 'error',
    'e18e/prefer-array-to-reversed': 'error',
    'e18e/prefer-array-to-sorted': 'error',
    'e18e/prefer-array-to-spliced': 'error',
    'e18e/prefer-nullish-coalescing': 'error',
    'e18e/prefer-object-has-own': 'error',
    'e18e/prefer-spread-syntax': 'error',
    'e18e/prefer-url-canparse': 'error',
    // moduleReplacements
    'e18e/ban-dependencies': 'error',
    // performanceImprovements
    'e18e/prefer-array-from-map': 'error',
    'e18e/prefer-timer-args': 'error',
    'e18e/prefer-date-now': 'error',
    'e18e/prefer-regex-test': 'error',
    'e18e/prefer-array-some': 'error',
    'e18e/prefer-static-regex': 'off',
    'e18e/prefer-string-fromcharcode': 'error',
  },
}
