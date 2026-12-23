import type { OxfmtConfig } from 'oxfmt'

import { mergeConfig } from './utils/mergeConfig'

const defaultConfig: OxfmtConfig = {
  printWidth: 80,
  semi: false,
  singleQuote: true,
  quoteProps: 'consistent',
  trailingComma: 'all',
  jsdoc: {
    preferCodeFences: true,
  },
  sortPackageJson: true,
  sortImports: {
    partitionByComment: true,
  },
  sortTailwindcss: {
    functions: ['cn', 'cva', 'clsx'],
  },
  ignorePatterns: [
    // build output
    '**/dist/**',
    // dependencies
    '**/node_modules/**',
    // cache
    '**/.turbo/**',
    '**/.tanstack/**',
    '**/vite.config.*.timestamp-*.*',
    // git
    '.git/**',
    '.github/**',
    // ide
    '.vscode/**',
    '.idea/**',
    // apple
    '**/.DS_Store',
    // lock files
    'package-lock.json',
    'yarn.lock',
    'pnpm-lock.yaml',
    'bun.lock',
  ],
}

const config = (userConfig?: OxfmtConfig): OxfmtConfig =>
  mergeConfig(defaultConfig, userConfig)

export default config
