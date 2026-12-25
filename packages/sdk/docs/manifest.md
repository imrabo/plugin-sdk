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

Optional publication metadata:

- repository: HTTPS Git source (`type: git`, `url`, optional `defaultRef`). The installer must resolve and pin an immutable commit before installation.
- publishing.visibility: ImRabo listing visibility (`public` or `private`); defaults to `private` when omitted.
- publishing.showPublisher: whether the publisher name is displayed in ImRabo listings; defaults to `true` when omitted.

These publication fields do not grant Git access. A private Git repository still requires separately authorized provider credentials. Publisher identity must remain available to ImRabo for ownership, security review and audit even when display is disabled.
