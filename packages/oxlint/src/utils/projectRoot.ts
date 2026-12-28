import * as fs from 'node:fs'
import * as path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT_MARKERS = [
  'pnpm-lock.yaml',
  'package-lock.json',
  'yarn.lock',
  'bun.lock',
  'upm.lock',
  'aube-lock.yaml',
]

const hasWorkspacesField = (dir: string): boolean => {
  const packageJsonPath = path.join(dir, 'package.json')
  if (!fs.existsSync(packageJsonPath)) {
    return false
  }
  try {
    const packageJson = JSON.parse(
      fs.readFileSync(packageJsonPath, 'utf8'),
    ) as { workspaces?: unknown }
    return packageJson.workspaces !== undefined
  } catch {
    return false
  }
}

const isProjectRoot = (dir: string): boolean =>
  ROOT_MARKERS.some((marker) => fs.existsSync(path.join(dir, marker))) ||
  hasWorkspacesField(dir)

const resolveDirectory = (target: string): string => {
  const resolved = path.resolve(target)
  try {
    return fs.statSync(resolved).isDirectory()
      ? resolved
      : path.dirname(resolved)
  } catch {
    return path.dirname(resolved)
  }
}

const normalizePath = (target: string): string =>
  process.platform === 'win32' ? target.toLowerCase() : target

export const getPackageDir = (): string => {
  const start = path.dirname(fileURLToPath(import.meta.url))
  let current = start
  for (;;) {
    if (fs.existsSync(path.join(current, 'package.json'))) {
      return current
    }
    const parent = path.dirname(current)
    if (parent === current) {
      return start
    }
    current = parent
  }
}

const PACKAGE_DIR_PREFIX = `${normalizePath(getPackageDir())}${path.sep}`

const parseLocation = (line: string): string | undefined => {
  const match = line.match(/(?:\(|\bat\s+)([^()]+):\d+:\d+\)?\s*$/)
  return match?.[1].replace(/^async\s+/, '')
}

const toFilePath = (location: string): string | undefined => {
  if (location.startsWith('node:')) {
    return undefined
  }
  if (location.startsWith('file:')) {
    try {
      return fileURLToPath(new URL(location))
    } catch {
      return undefined
    }
  }
  return path.isAbsolute(location) ? location : undefined
}

export const getCallerFile = (): string | undefined => {
  const stack = new Error('resolve caller file').stack
  if (!stack) {
    return undefined
  }
  for (const line of stack.split('\n').slice(1)) {
    const location = parseLocation(line)
    if (!location) {
      continue
    }
    const filePath = toFilePath(location)
    if (!filePath) {
      continue
    }
    if (normalizePath(filePath).startsWith(PACKAGE_DIR_PREFIX)) {
      continue
    }
    return filePath
  }
  return undefined
}

export const findProjectRoot = (
  from: string = process.cwd(),
): string | undefined => {
  let current = resolveDirectory(from)
  for (;;) {
    if (isProjectRoot(current)) {
      return current
    }
    const parent = path.dirname(current)
    if (parent === current) {
      return undefined
    }
    current = parent
  }
}

export interface IsInProjectRootOptions {
  /** Explicit project root. Detected automatically when omitted. */
  rootDir?: string
}

export const isInProjectRoot = (
  filePath?: string,
  options: IsInProjectRootOptions = {},
): boolean => {
  const targetFile = filePath ?? getCallerFile() ?? process.cwd()
  const targetDirectory = resolveDirectory(targetFile)
  const projectRoot = options.rootDir
    ? path.resolve(options.rootDir)
    : findProjectRoot(targetDirectory)
  if (!projectRoot) {
    return false
  }
  return normalizePath(targetDirectory) === normalizePath(projectRoot)
}
