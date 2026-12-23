# Oxlint Config

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)
![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

English | [中文](./README.zh.md)

## Installation

```sh
pnpm add -D @ducheng1/oxlint-config oxlint
```

If you are using `TypeScript`, install `oxlint-tsgolint` additionally, or disable `typeAware` and `typeCheck`.

```sh
pnpm add -D oxlint-tsgolint
```

## Usage

Create an `oxlint.config.ts` file in your project root and pick the preset that matches your project:

```typescript
import { baseConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [baseConfig()],
})
```

For a TypeScript project, use `typescriptConfig`:

```typescript
import { typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [typescriptConfig()],
})
```

## Available presets

| Config     | Import                                                       | Built-in rules                                  |
| ---------- | ------------------------------------------------------------ | ----------------------------------------------- |
| Base       | `import { baseConfig } from '@ducheng1/oxlint-config'`       | `eslint`, `import`, `promise`, `unicorn`        |
| TypeScript | `import { typescriptConfig } from '@ducheng1/oxlint-config'` | `typescript` (with type-aware checking enabled) |
| React      | `import { reactConfig } from '@ducheng1/oxlint-config'`      | Base plus `react`, `react-perf`                 |
| Next.js    | `import { nextjsConfig } from '@ducheng1/oxlint-config'`     | Base plus `react`, `react-perf`, `nextjs`       |
| Vue        | `import { vueConfig } from '@ducheng1/oxlint-config'`        | Base plus `vue`                                 |

All presets also enable `env.builtin` and ignore common generated files, lockfiles, editor folders, and caches (`node_modules`, `dist`, `.turbo`, `.tanstack`, etc.).

## Extending a preset

Every preset accepts an optional custom config, which is deep-merged into the preset:

```typescript
import { typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [
    typescriptConfig({
      rules: {
        // Your project-specific rules
      },
    }),
  ],
})
```

Merge behavior:

- Plain objects (e.g. `rules`, `env`, `options`) are merged recursively; user values take precedence
- Arrays under `extends`, `plugins`, and `ignorePatterns` are concatenated and deduplicated
- Other arrays (e.g. a rule's severity/options tuple) are replaced by the user value

Rules can also be added or overridden directly on the config:

```typescript
import { typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [typescriptConfig()],
  rules: {
    // Your project-specific rules
  },
})
```
