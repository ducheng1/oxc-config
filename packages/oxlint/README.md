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

Create an `oxlint.config.ts` file in your project root and configure it through the unified `defineConfig` entry:

```typescript
import { defineConfig } from '@ducheng1/oxlint-config'

export default defineConfig({
  typescript: true,
  react: true,
})
```

## Options

`eslint`, `import`, `promise`, and `unicorn` rules are enabled by default. Other modules are opt-in:

| Option       | Default | Description                                         |
| ------------ | ------- | --------------------------------------------------- |
| `eslint`     | `true`  | `eslint` rules                                      |
| `import`     | `true`  | `import` rules                                      |
| `promise`    | `true`  | `promise` rules                                     |
| `unicorn`    | `true`  | `unicorn` rules                                     |
| `typescript` | `false` | `typescript` rules with type-aware checking enabled |
| `react`      | `false` | `react` and `react-perf` rules                      |
| `nextjs`     | `false` | `react`, `react-perf`, and `nextjs` rules           |
| `vue`        | `false` | `vue` rules                                         |

Every module option accepts a `boolean` or a config object to override the module's rules:

```typescript
import { defineConfig } from '@ducheng1/oxlint-config'

export default defineConfig({
  react: {
    rules: {
      'react/no-array-index-key': 'off',
    },
  },
  typescript: false,
})
```

Built-in `env.builtin`, `env.es2020`, `env.browser` are enabled, and common generated files, lockfiles, editor folders, and caches (`node_modules`, `dist`, `.turbo`, `.tanstack`, etc.) are ignored by default.

## Passing custom config

Any other `OxlintConfig` fields can be passed in the first argument. Additional config objects can be passed as rest arguments, deep-merged from left to right with later values taking precedence:

```typescript
import { defineConfig } from '@ducheng1/oxlint-config'

export default defineConfig(
  {
    typescript: true,
    react: true,
    ignorePatterns: ['route-tree.gen.ts'],
  },
  {
    rules: {
      // Your project-specific rules
    },
  },
)
```

`ignorePatterns` is merged with the built-in patterns, so generated files such as `**/dist/**` and `**/node_modules/**` stay ignored.

Merge behavior:

- Plain objects (e.g. `rules`, `env`, `options`) are merged recursively; later values take precedence
- Arrays under `extends`, `plugins`, and `ignorePatterns` are concatenated and deduplicated
- Other arrays (e.g. a rule's severity/options tuple) are replaced by the later value
