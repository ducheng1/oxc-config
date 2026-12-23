## Oxlint Config

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)
![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

[English](./README.md) | 中文

## 安装

```sh
pnpm add -D @ducheng1/oxlint-config oxlint
```

## 使用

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

## 可用预设

| 预设       | 导入方式                                                     | 内置规则                                                |
| ---------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| Base       | `import { baseConfig } from '@ducheng1/oxlint-config'`       | `eslint`、`import`、`node`、`oxc`、`promise`、`unicorn` |
| TypeScript | `import { typescriptConfig } from '@ducheng1/oxlint-config'` | 包含 Base 的全部规则，并额外启用 `typescript`           |

两个预设均启用了 `env.builtin`，并忽略常见的生成文件、锁文件、编辑器目录和缓存目录（`node_modules`、`dist`、`.turbo`、`.tanstack` 等）。

## 扩展预设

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
