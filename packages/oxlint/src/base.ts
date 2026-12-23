import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import { eslintConfig, importConfig, nodeConfig, oxcConfig, promiseConfig, unicornConfig } from './modules'

const baseConfig: OxlintConfig = {
  extends: [eslintConfig, importConfig, nodeConfig, oxcConfig, promiseConfig, unicornConfig],
  env: {
    builtin: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

export default baseConfig
