import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import { eslintConfig, importConfig, nodeConfig, oxcConfig, promiseConfig, tsConfig, unicornConfig } from './modules'

const typescriptConfig: OxlintConfig = {
  extends: [eslintConfig, importConfig, nodeConfig, oxcConfig, promiseConfig, unicornConfig, tsConfig],
  env: {
    builtin: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

export default typescriptConfig
