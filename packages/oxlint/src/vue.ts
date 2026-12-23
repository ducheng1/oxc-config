import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import {
  eslintRules,
  importRules,
  promiseRules,
  unicornRules,
  vueRules,
} from './modules'
import { mergeConfig } from './utils/mergeConfig'

const defaultVueConfig: OxlintConfig = {
  extends: [eslintRules, importRules, promiseRules, unicornRules, vueRules],
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

const vueConfig = (userConfig?: OxlintConfig): OxlintConfig =>
  mergeConfig(defaultVueConfig, userConfig)

export default vueConfig
