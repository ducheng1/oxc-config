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

![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

- [文档](./packages/oxfmt/README.zh.md)

## Oxlint Config

![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

- [文档](./packages/oxlint/README.zh.md)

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
