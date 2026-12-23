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

- [Document](./packages/oxfmt/README.md)

## Oxlint Config

![NPM Version](https://img.shields.io/npm/v/%40ducheng1%2Foxlint-config)

- [Document](./packages/oxlint/README.md)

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
