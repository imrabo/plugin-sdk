# @imrabo/plugin-sdk

Public TypeScript contracts and utilities for building ImRabo desktop plugins.

**Current release:** `0.0.2` · **License:** MIT

## Install

```bash
npm install @imrabo/plugin-sdk
# or
pnpm add @imrabo/plugin-sdk
```

## Scope

Provides plugin manifest types, lifecycle contracts, context interfaces, command/event contracts and validation helpers.

The SDK does not execute plugins or grant privileged desktop access. The ImRabo host enforces permissions, storage boundaries, credentials, process isolation and compatibility.

## Documentation

- [Development guide](https://github.com/imrabo/plugin-sdk/blob/main/docs/development.md)
- [Lifecycle contracts](https://github.com/imrabo/plugin-sdk/blob/main/packages/sdk/docs/lifecycle.md)
- [Plugin manifest schema](./schemas/plugin.schema.json)
- [Publishing guide](https://github.com/imrabo/plugin-sdk/blob/main/docs/publishing.md)

[npm package](https://www.npmjs.com/package/@imrabo/plugin-sdk) · [GitHub repository](https://github.com/imrabo/plugin-sdk)

MIT License.
