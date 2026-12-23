# Oxc Config

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)

English | [中文](./README.zh.md)

A collection of shared, opinionated configuration presets for [Oxc](https://oxc.rs/) tooling:

| Package                                     | Description                          |
| ------------------------------------------- | ------------------------------------ |
| [`@ducheng1/oxfmt-config`](#oxfmt-config)   | Shared formatting preset for `oxfmt` |
| [`@ducheng1/oxlint-config`](#oxlint-config) | Shared linting presets for `oxlint`  |

## Requirements

- Node.js (ESM)
- `oxfmt` or `oxlint` installed in your project

## Oxfmt Config

![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxfmt-config)

### Installation

```sh
pnpm add -D @ducheng1/oxfmt-config oxfmt
```

### Usage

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

### Included defaults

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

## Oxlint Config

![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

### Installation

```sh
pnpm add -D @ducheng1/oxlint-config oxlint
```

### Usage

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

### Available presets

| Config     | Import                                                       | Built-in rules                                          |
| ---------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| Base       | `import { baseConfig } from '@ducheng1/oxlint-config'`       | `eslint`, `import`, `node`, `oxc`, `promise`, `unicorn` |
| TypeScript | `import { typescriptConfig } from '@ducheng1/oxlint-config'` | Everything in Base plus `typescript`                    |

Both presets also enable `env.builtin` and ignore common generated files, lockfiles, editor folders, and caches (`node_modules`, `dist`, `.turbo`, `.tanstack`, etc.).

### Extending a preset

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

## Development

This repository is a pnpm + Turborepo monorepo. From the repository root:

```sh
pnpm install
pnpm build   # Build all packages
pnpm lint    # Run oxlint
pnpm format  # Run oxfmt
```

## License

[Apache-2.0](./LICENSE)
