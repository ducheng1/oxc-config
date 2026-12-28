# Oxlint Config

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

在项目根目录创建 `oxlint.config.ts` 文件，通过统一的 `defineConfig` 入口进行配置：

```typescript
import { defineConfig } from '@ducheng1/oxlint-config'

export default defineConfig({
  typescript: true,
  react: true,
})
```

## 配置项

`eslint`、`import`、`promise`、`unicorn` 规则默认启用，其余模块按需开启：

| 配置项       | 默认值  | 说明                                      |
| ------------ | ------- | ----------------------------------------- |
| `eslint`     | `true`  | `eslint` 规则                             |
| `import`     | `true`  | `import` 规则                             |
| `promise`    | `true`  | `promise` 规则                            |
| `unicorn`    | `true`  | `unicorn` 规则                            |
| `typescript` | `false` | `typescript` 规则（启用 type-aware 检查） |
| `react`      | `false` | `react`、`react-perf` 规则                |
| `nextjs`     | `false` | `react`、`react-perf`、`nextjs` 规则      |
| `vue`        | `false` | `vue` 规则                                |

每个模块配置项都支持传入布尔值，或传入配置对象对模块规则进行覆盖：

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

默认启用 `env.builtin`、`env.es2020`、`env.browser`，并忽略常见的生成文件、锁文件、编辑器目录和缓存目录（`node_modules`、`dist`、`.turbo`、`.tanstack` 等）。

## 传入自定义配置

其他 `OxlintConfig` 字段可直接写在第一个参数中；额外的配置对象可通过 rest 参数传入，按从左到右的顺序深度合并，后传入的值优先：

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
      // 你的项目专属规则
    },
  },
)
```

`ignorePatterns` 会与内置忽略规则合并，`**/dist/**`、`**/node_modules/**` 等内置规则始终生效。

合并规则：

- 普通对象（如 `rules`、`env`、`options`）递归合并，后传入的配置优先
- `extends`、`plugins`、`ignorePatterns` 数组拼接并去重
- 其他数组（如规则级别/选项数组）直接以后传入的配置覆盖

## 工具函数

`isInProjectRoot` 用于判断文件是否直接位于项目根目录；省略 `filePath` 时判断调用它的文件（无法识别时回退到当前工作目录）。项目根目录通过向上查找最近的 Git 或 workspace 根目录确定（`.git`、`pnpm-workspace.yaml`、`lerna.json`、包含 `workspaces` 的 `package.json` 等）：

```typescript
import { isInProjectRoot } from '@ducheng1/oxlint-config'

isInProjectRoot('oxlint.config.ts') // true
isInProjectRoot('src/index.ts') // false
isInProjectRoot('oxlint.config.ts', { rootDir: process.cwd() }) // true
```

`findProjectRoot` 返回识别到的项目根目录，未找到时返回 `undefined`。
