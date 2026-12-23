import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import {
  eslintRules,
  importRules,
  promiseRules,
  reactRules,
  unicornRules,
} from './modules'
import { mergeConfig } from './utils/mergeConfig'

const defaultReactConfig: OxlintConfig = {
  extends: [eslintRules, importRules, promiseRules, unicornRules, reactRules],
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

const reactConfig = (userConfig?: OxlintConfig): OxlintConfig =>
  mergeConfig(defaultReactConfig, userConfig)

export default reactConfig
