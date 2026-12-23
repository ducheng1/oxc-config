# Oxlint Config

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)
![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

English | [中文](./README.zh.md)

## Installation

```sh
pnpm add -D @ducheng1/oxlint-config oxlint
```

## Usage

Create an `oxlint.config.ts` file in your project root and pick the preset that matches your project:

```typescript
import { baseConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [baseConfig],
})
```

For a TypeScript project, use `typescriptConfig`:

```typescript
import { typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [typescriptConfig],
})
```

## Available presets

| Config     | Import                                                       | Built-in rules                                          |
| ---------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| Base       | `import { baseConfig } from '@ducheng1/oxlint-config'`       | `eslint`, `import`, `node`, `oxc`, `promise`, `unicorn` |
| TypeScript | `import { typescriptConfig } from '@ducheng1/oxlint-config'` | Everything in Base plus `typescript`                    |

Both presets also enable `env.builtin` and ignore common generated files, lockfiles, editor folders, and caches (`node_modules`, `dist`, `.turbo`, `.tanstack`, etc.).

## Extending a preset

Add or override rules alongside the preset:

```typescript
import { typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [typescriptConfig],
  rules: {
    // Your project-specific rules
  },
})
```
