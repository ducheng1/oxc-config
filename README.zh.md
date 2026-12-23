# Oxc Config

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)

[English](./README.md) | 中文

一套面向 [Oxc](https://oxc.rs/) 工具链的共享配置预设：

| 包                                          | 说明                |
| ------------------------------------------- | ------------------- |
| [`@ducheng1/oxfmt-config`](#oxfmt-config)   | `oxfmt` 的共享预设  |
| [`@ducheng1/oxlint-config`](#oxlint-config) | `oxlint` 的共享预设 |

## 环境要求

- Node.js（ESM）
- 项目中已安装 `oxfmt` 或 `oxlint`

## Oxfmt Config

![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxfmt-config)

### 安装

```sh
pnpm add -D @ducheng1/oxfmt-config oxfmt
```

### 使用

在项目根目录创建 `oxfmt.config.ts` 文件：

```typescript
import config from '@ducheng1/oxfmt-config'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...config,
})
```

展开预设后，可以覆盖任意选项：

```typescript
import config from '@ducheng1/oxfmt-config'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...config,
  singleQuote: false,
})
```

### 默认配置

该预设包含以下配置项：

- `printWidth`：`120`
- `semi`：`false`
- `singleQuote`：`true`
- `quoteProps`：`'consistent'`
- `trailingComma`：`'all'`
- `jsdoc.preferCodeFences`：`true`
- `sortPackageJson`：`true`
- `sortImports.partitionByComment`：`true`
- `sortTailwindcss.functions`：`['cn', 'cva', 'clsx']`
- `ignorePatterns`：忽略构建产物、锁文件、编辑器目录以及工具缓存（如 `dist`、`node_modules`、`.turbo`、`.tanstack`）

## Oxlint Config

![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

### 安装

```sh
pnpm add -D @ducheng1/oxlint-config oxlint
```

### 使用

在项目根目录创建 `oxlint.config.ts` 文件，并选择与项目匹配的预设：

```typescript
import { baseConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [baseConfig],
})
```

如果是 TypeScript 项目，请使用 `typescriptConfig`：

```typescript
import { typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [typescriptConfig],
})
```

### 可用预设

| 预设       | 导入方式                                                     | 内置规则                                                |
| ---------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| Base       | `import { baseConfig } from '@ducheng1/oxlint-config'`       | `eslint`、`import`、`node`、`oxc`、`promise`、`unicorn` |
| TypeScript | `import { typescriptConfig } from '@ducheng1/oxlint-config'` | 包含 Base 的全部规则，并额外启用 `typescript`           |

两个预设均启用了 `env.builtin`，并忽略常见的生成文件、锁文件、编辑器目录和缓存目录（`node_modules`、`dist`、`.turbo`、`.tanstack` 等）。

### 扩展预设

在预设基础上添加或覆盖规则：

```typescript
import { typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [typescriptConfig],
  rules: {
    // 你的项目专属规则
  },
})
```

## 开发

本仓库是使用 pnpm + Turborepo 的 Monorepo。在仓库根目录执行：

```sh
pnpm install
pnpm build   # 构建所有包
pnpm lint    # 运行 oxlint
pnpm format  # 运行 oxfmt
```

## 许可证

[Apache-2.0](./LICENSE)
