# Oxfmt Config

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)
![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxfmt-config)

English | [中文](./README.zh.md)

## Installation

```sh
pnpm add -D @ducheng1/oxfmt-config oxfmt
```

## Usage

Create an `oxfmt.config.ts` file in your project root:

```typescript
import config from '@ducheng1/oxfmt-config'
import { defineConfig } from 'oxfmt'

export default defineConfig(config())
```

You can pass your own options as an argument; they are deep-merged with the preset and take precedence:

```typescript
import config from '@ducheng1/oxfmt-config'
import { defineConfig } from 'oxfmt'

export default defineConfig(
  config({
    singleQuote: false,
  }),
)
```

Merge behavior:

- Plain objects (e.g. `jsdoc`, `sortImports`, `sortTailwindcss`) are merged recursively; user values take precedence
- `ignorePatterns` arrays are concatenated and deduplicated
- Other values (including nested arrays) are replaced by the user value

## Included defaults

The preset configures the following options:

- `printWidth`: `80`
- `semi`: `false`
- `singleQuote`: `true`
- `quoteProps`: `'consistent'`
- `trailingComma`: `'all'`
- `jsdoc.preferCodeFences`: `true`
- `sortPackageJson`: `true`
- `sortImports.partitionByComment`: `true`
- `sortTailwindcss.functions`: `['cn', 'cva', 'clsx']`
- `ignorePatterns`: build output, lockfiles, editor folders, and tool caches (e.g. `dist`, `node_modules`, `.turbo`, `.tanstack`)
