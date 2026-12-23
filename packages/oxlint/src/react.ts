import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import {
  eslintRules,
  importRules,
  promiseRules,
  reactRules,
  unicornRules,
} from './modules'

const reactConfig: OxlintConfig = {
  extends: [eslintRules, importRules, promiseRules, unicornRules, reactRules],
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

export default reactConfig
