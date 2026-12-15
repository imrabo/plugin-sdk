# Plugin manifest

The canonical schema is published at schemas/plugin.schema.json and included in the npm package.

Required properties:

- manifestVersion: current value 1.
- id: stable reverse-domain plugin identifier.
- name and description: user-facing metadata.
- version: Semantic Versioning value.
- publisher: publisher identity and optional public contact information.
- runtime: Node entry point and protocol identifier.
- permissions: declared requests, not granted capabilities.
- compatibility: supported ImRabo host range and optional desktop platforms.

The host validates the schema before installation and activation, then separately checks archive paths, integrity, signatures, compatibility and user-approved permissions. A valid manifest does not mean that the package is trusted or safe.
