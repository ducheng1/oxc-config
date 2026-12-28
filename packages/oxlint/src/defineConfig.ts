import * as path from 'node:path'
import { pathToFileURL } from 'node:url'

import { isPackageExists } from 'local-pkg'
import type { OxlintConfig } from 'oxlint'

import { IGNORE_PATTERNS } from './constant/ignore'
import {
  eslintRules,
  importRules,
  nextjsRules,
  promiseRules,
  reactRules,
  typescriptRules,
  unicornRules,
  vueRules,
  oxcRules,
} from './modules'
import { e18eRules } from './plugins'
import { mergeConfig } from './utils/mergeConfig'
import { getCallerFile, isInProjectRoot } from './utils/projectRoot'

/**
 * A module can be enabled with `true`, disabled with `false`, or enabled with
 * custom overrides by passing a config object.
 */
export type ModuleConfig = boolean | OxlintConfig

/**
 * Options for the first `defineConfig` argument.
 *
 * Extends `OxlintConfig`, so top-level fields such as `rules`, `extends`,
 * `plugins`, `env`, `options`, and `overrides` can be passed directly.
 */
export interface DefineConfigOptions extends OxlintConfig {
  eslint?: ModuleConfig
  import?: ModuleConfig
  promise?: ModuleConfig
  unicorn?: ModuleConfig
  typescript?: ModuleConfig
  react?: ModuleConfig
  nextjs?: ModuleConfig
  vue?: ModuleConfig
  oxc?: ModuleConfig
  e18e?: ModuleConfig
}

interface ModuleDefinition {
  base: OxlintConfig
  enabledByDefault?: boolean
}

const defaultBaseConfig: OxlintConfig = {
  env: {
    builtin: true,
    es2020: true,
    browser: true,
  },
  ignorePatterns: IGNORE_PATTERNS,
}

// Next.js projects use React, so enabling nextjs also enables React rules.
const nextjsModule: OxlintConfig = mergeConfig(reactRules, nextjsRules)

const resolveModuleConfig = (
  { base, enabledByDefault = false }: ModuleDefinition,
  option: ModuleConfig | undefined,
): OxlintConfig | undefined => {
  if (option === false) {
    return undefined
  }
  if (option === undefined) {
    return enabledByDefault ? base : undefined
  }
  if (option === true) {
    return base
  }
  return mergeConfig(base, option)
}

export const defineConfig = (
  options: DefineConfigOptions = {},
  ...configs: (OxlintConfig | undefined)[]
): OxlintConfig => {
  const {
    eslint,
    import: importOption,
    promise,
    unicorn,
    typescript,
    react,
    nextjs,
    vue,
    oxc,
    e18e,
    ...userConfig
  } = options

  const callerFile = getCallerFile()
  const packagePaths = callerFile
    ? [pathToFileURL(path.dirname(callerFile)).href]
    : undefined
  const isPackageInstalled = (name: string): boolean =>
    isPackageExists(name, packagePaths ? { paths: packagePaths } : undefined)

  // Oxlint only allows `options.typeAware` and `options.typeCheck` in the root
  // config file, so nested configs must not include them at all.
  const isRootConfig = callerFile ? isInProjectRoot(callerFile) : false
  const enableTypeCheck =
    isRootConfig &&
    (isPackageInstalled('oxlint-tsgolint') || isPackageInstalled('tsrs'))

  const typescriptModule: OxlintConfig = isRootConfig
    ? {
        ...typescriptRules,
        options: {
          typeAware: enableTypeCheck,
          typeCheck: enableTypeCheck,
        },
      }
    : typescriptRules

  const modules: [ModuleDefinition, ModuleConfig | undefined][] = [
    [{ base: eslintRules, enabledByDefault: true }, eslint],
    [{ base: importRules, enabledByDefault: true }, importOption],
    [{ base: promiseRules, enabledByDefault: true }, promise],
    [{ base: unicornRules, enabledByDefault: true }, unicorn],
    [{ base: oxcRules, enabledByDefault: true }, oxc],
    [{ base: e18eRules, enabledByDefault: true }, e18e],
    [
      {
        base: typescriptModule,
        enabledByDefault: isPackageInstalled('typescript'),
      },
      typescript,
    ],
    [
      { base: reactRules, enabledByDefault: isPackageInstalled('react') },
      react,
    ],
    [
      { base: nextjsModule, enabledByDefault: isPackageInstalled('next') },
      nextjs,
    ],
    [{ base: vueRules, enabledByDefault: isPackageInstalled('vue') }, vue],
  ]

  const presetConfig = modules.reduce<OxlintConfig>(
    (config, [definition, option]) => {
      const moduleConfig = resolveModuleConfig(definition, option)
      return moduleConfig ? mergeConfig(config, moduleConfig) : config
    },
    defaultBaseConfig,
  )

  return configs.reduce<OxlintConfig>(
    (config, userConfigItem) => mergeConfig(config, userConfigItem),
    mergeConfig(presetConfig, userConfig),
  )
}
