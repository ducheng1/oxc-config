import type { OxfmtConfig } from 'oxfmt'

import { DeepMerge } from './deepMerge'

const CONCAT_ARRAY_KEYS = new Set(['ignorePatterns'])

export const mergeConfig = (
  baseConfig: OxfmtConfig,
  userConfig?: OxfmtConfig,
): OxfmtConfig =>
  DeepMerge.merge(baseConfig, userConfig, {
    shouldConcatArray: (key) => CONCAT_ARRAY_KEYS.has(key),
  })
