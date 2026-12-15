# @imrabo/plugin-sdk

Public TypeScript contracts and utilities for building ImRabo desktop plugins.

## Install

```bash
pnpm add @imrabo/plugin-sdk
```

## Scope

Provides plugin manifest types, lifecycle contracts, context interfaces, command/event contracts and validation helpers. It does not execute plugins or grant privileged desktop access. The ImRabo host enforces permissions, storage boundaries, credentials, process isolation and compatibility.

See the repository docs for [development](https://github.com/imrabo/plugin-sdk/blob/main/docs/development.md), [lifecycle](https://github.com/imrabo/plugin-sdk/blob/main/packages/sdk/docs/lifecycle.md), [manifest](./schemas/plugin.schema.json) and [publishing](https://github.com/imrabo/plugin-sdk/blob/main/docs/publishing.md).

MIT License.
