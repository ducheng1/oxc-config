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

export default defineConfig({
  ...config,
})
```

You can override any option after spreading the preset:

```typescript
import config from '@ducheng1/oxfmt-config'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...config,
  singleQuote: false,
})
```

## Included defaults

The preset configures the following options:

- `printWidth`: `120`
- `semi`: `false`
- `singleQuote`: `true`
- `quoteProps`: `'consistent'`
- `trailingComma`: `'all'`
- `jsdoc.preferCodeFences`: `true`
- `sortPackageJson`: `true`
- `sortImports.partitionByComment`: `true`
- `sortTailwindcss.functions`: `['cn', 'cva', 'clsx']`
- `ignorePatterns`: build output, lockfiles, editor folders, and tool caches (e.g. `dist`, `node_modules`, `.turbo`, `.tanstack`)
