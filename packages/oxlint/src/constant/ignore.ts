export const IGNORE_PATTERNS = [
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
  'upm.lock',
  'aube-lock.yaml',
]
