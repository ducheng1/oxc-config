# Oxfmt Config

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)
![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxfmt-config)

[English](./README.md) | 中文

## 安装

```sh
pnpm add -D @ducheng1/oxfmt-config oxfmt
```

## 使用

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

## 默认配置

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
