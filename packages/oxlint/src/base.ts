import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import { eslintRules, importRules, promiseRules, unicornRules } from './modules'
import { mergeConfig } from './utils/mergeConfig'

const defaultBaseConfig: OxlintConfig = {
  extends: [eslintRules, importRules, promiseRules, unicornRules],
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

const baseConfig = (userConfig?: OxlintConfig): OxlintConfig =>
  mergeConfig(defaultBaseConfig, userConfig)

export default baseConfig
