import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import { eslintRules, importRules, promiseRules, unicornRules } from './modules'

const baseConfig: OxlintConfig = {
  extends: [eslintRules, importRules, promiseRules, unicornRules],
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

export default baseConfig
