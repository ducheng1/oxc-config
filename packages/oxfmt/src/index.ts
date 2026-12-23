import type { OxfmtConfig } from 'oxfmt'

const config: OxfmtConfig = {
  printWidth: 120,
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

export default config
