import { describe, expect, it } from 'vitest';
import { validatePluginManifest } from '../src/index.js';
const valid = {
  manifestVersion: 1,
  id: 'com.example.hello',
  name: 'Hello',
  version: '1.0.0',
  description: 'Example plugin',
  publisher: { name: 'Example' },
  runtime: { type: 'node', entry: 'dist/index.js', protocol: 'imrabo-plugin-v1' },
  permissions: [],
  compatibility: { imrabo: '>=0.1.0', platforms: ['linux'] },
};
describe('validatePluginManifest', () => {
  it('accepts a valid manifest', () => expect(validatePluginManifest(valid).valid).toBe(true));
  it('accepts Git source and publication settings', () =>
    expect(
      validatePluginManifest({
        ...valid,
        repository: { type: 'git', url: 'https://github.com/example/plugin', defaultRef: 'v1.0.0' },
        publishing: { visibility: 'public', showPublisher: false },
      }).valid,
    ).toBe(true));
  it('rejects unsupported publication visibility', () =>
    expect(validatePluginManifest({ ...valid, publishing: { visibility: 'unlisted' } }).valid).toBe(
      false,
    ));
  it('rejects non-HTTPS repository URLs', () =>
    expect(
      validatePluginManifest({
        ...valid,
        repository: { type: 'git', url: 'http://github.com/example/plugin' },
      }).valid,
    ).toBe(false));
  it('rejects a missing identity', () =>
    expect(validatePluginManifest({ ...valid, id: undefined }).valid).toBe(false));
  it('rejects path traversal entry points', () =>
    expect(
      validatePluginManifest({ ...valid, runtime: { ...valid.runtime, entry: '../outside.js' } })
        .valid,
    ).toBe(false));
  it('rejects unknown fields', () =>
    expect(validatePluginManifest({ ...valid, unsafe: true }).valid).toBe(false));
  it('accepts valid prerelease and build metadata', () =>
    expect(validatePluginManifest({ ...valid, version: '1.0.0-alpha.1+build.5' }).valid).toBe(
      true,
    ));
  it.each(['1.0.0garbage', '1.0.0.1', '01.0.0', '1.0', '1.0.0-01'])(
    'rejects malformed plugin semantic version %s',
    (version) => {
      const result = validatePluginManifest({ ...valid, version });
      expect(result.valid).toBe(false);
    },
  );
});
