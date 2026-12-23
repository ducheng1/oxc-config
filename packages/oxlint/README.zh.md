## Oxlint Config

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)
![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

[English](./README.md) | 中文

## 安装

```sh
pnpm add -D @ducheng1/oxlint-config oxlint
```

如果使用`TypeScript`，请额外安装`oxlint-tsgolint`，或关闭`typeAware`和`typeCheck`。

```sh
pnpm add -D oxlint-tsgolint
```

## 使用

在项目根目录创建 `oxlint.config.ts` 文件，并选择与项目匹配的预设：

```typescript
import { baseConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [baseConfig()],
})
```

如果是 TypeScript 项目，请使用 `typescriptConfig`：

```typescript
import { typescriptConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [typescriptConfig()],
})
```

## 可用预设

| 预设       | 导入方式                                                     | 内置规则                                  |
| ---------- | ------------------------------------------------------------ | ----------------------------------------- |
| Base       | `import { baseConfig } from '@ducheng1/oxlint-config'`       | `eslint`、`import`、`promise`、`unicorn`  |
| TypeScript | `import { typescriptConfig } from '@ducheng1/oxlint-config'` | `typescript`（启用 type-aware 检查）      |
| React      | `import { reactConfig } from '@ducheng1/oxlint-config'`      | Base 加上 `react`、`react-perf`           |
| Next.js    | `import { nextjsConfig } from '@ducheng1/oxlint-config'`     | Base 加上 `react`、`react-perf`、`nextjs` |
| Vue        | `import { vueConfig } from '@ducheng1/oxlint-config'`        | Base 加上 `vue`                           |

所有预设均启用了 `env.builtin`，并忽略常见的生成文件、锁文件、编辑器目录和缓存目录（`node_modules`、`dist`、`.turbo`、`.tanstack` 等）。

## 扩展预设

所有预设都是函数，可传入自定义配置，与预设进行深度合并：

```typescript
import { typescriptConfig, vueConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [
    typescriptConfig({
      rules: {
        // 你的项目专属规则
      },
    }),
    vueConfig(),
  ],
})
```

合并规则：

- 普通对象（如 `rules`、`env`、`options`）递归合并，用户配置优先
- `extends`、`plugins`、`ignorePatterns` 数组拼接并去重
- 其他数组（如规则级别/选项数组）直接以用户配置覆盖

也可以直接在配置对象上添加或覆盖规则：

```typescript
import { typescriptConfig, vueConfig } from '@ducheng1/oxlint-config'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [typescriptConfig(), vueConfig()],
  rules: {
    // 你的项目专属规则
  },
})
```
