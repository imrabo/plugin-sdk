# ImRabo Plugin SDK

Public TypeScript SDK for developing ImRabo desktop extensions.

## Package

- npm: [`@imrabo/plugin-sdk`](https://www.npmjs.com/package/@imrabo/plugin-sdk)
- Current release: `0.0.2`
- License: MIT
- Runtime contract: Node.js companion process with JSON-serializable host messages
- Manifest schema: [`packages/sdk/schemas/plugin.schema.json`](packages/sdk/schemas/plugin.schema.json)

## Install

```bash
npm install @imrabo/plugin-sdk
# or
pnpm add @imrabo/plugin-sdk
```

## Development

```bash
corepack enable
corepack prepare pnpm@10.34.10 --activate
pnpm install --frozen-lockfile
pnpm check
```

## Repository layout

- `packages/sdk`: publishable npm package
- `packages/sdk/src`: public TypeScript API
- `packages/sdk/tests`: unit and contract tests
- `packages/sdk/schemas`: published JSON Schema
- `docs`: developer and maintainer documentation
- `.github/workflows`: CI and npm publishing automation

## Architecture boundary

The SDK provides types, manifests, validation and developer-facing contracts. It does not execute plugins, grant OS access, store secrets, enforce permissions, install extensions or sandbox code. Those responsibilities remain in the private ImRabo desktop host.

## Documentation

See [documentation](docs/README.md), [contributing](CONTRIBUTING.md), [security](SECURITY.md) and [npm publishing](docs/publishing.md).

## Releases

Releases are published to npm through GitHub Actions Trusted Publishing. See [the release procedure](docs/publishing.md).

[View on npm](https://www.npmjs.com/package/@imrabo/plugin-sdk) · [GitHub repository](https://github.com/imrabo/plugin-sdk)
