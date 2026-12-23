import type { OxlintConfig } from 'oxlint'

import { DeepMerge } from './deepMerge'

const CONCAT_ARRAY_KEYS = new Set(['extends', 'plugins', 'ignorePatterns'])

export const mergeConfig = (
  baseConfig: OxlintConfig,
  userConfig?: OxlintConfig,
): OxlintConfig =>
  DeepMerge.merge(baseConfig, userConfig, {
    shouldConcatArray: (key) => CONCAT_ARRAY_KEYS.has(key),
  })
