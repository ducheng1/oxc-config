import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import {
  eslintRules,
  importRules,
  nextjsRules,
  promiseRules,
  reactRules,
  unicornRules,
} from './modules'

const nextjsConfig: OxlintConfig = {
  extends: [
    eslintRules,
    importRules,
    promiseRules,
    unicornRules,
    reactRules,
    nextjsRules,
  ],
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

export default nextjsConfig
