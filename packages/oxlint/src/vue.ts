import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import {
  eslintRules,
  importRules,
  promiseRules,
  unicornRules,
  vueRules,
} from './modules'

const vueConfig: OxlintConfig = {
  extends: [eslintRules, importRules, promiseRules, unicornRules, vueRules],
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

export default vueConfig
