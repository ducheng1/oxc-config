import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import { typescriptRules } from './modules'
import { mergeConfig } from './utils/mergeConfig'

const defaultTypescriptConfig: OxlintConfig = {
  extends: [typescriptRules],
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  options: {
    typeAware: true,
    typeCheck: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

const typescriptConfig = (userConfig?: OxlintConfig): OxlintConfig =>
  mergeConfig(defaultTypescriptConfig, userConfig)

export default typescriptConfig
