import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import { typescriptRules } from './modules'

const typescriptConfig: OxlintConfig = {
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

export default typescriptConfig
