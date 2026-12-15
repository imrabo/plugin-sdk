import { describe, expect, it } from 'vitest';
import { definePlugin } from '../src/index.js';
const manifest = {
  manifestVersion: 1 as const,
  id: 'com.example.test',
  name: 'Test',
  version: '1.0.0',
  description: 'A test plugin',
  publisher: { name: 'ImRabo' },
  runtime: { type: 'node' as const, entry: 'dist/index.js', protocol: 'imrabo-plugin-v1' as const },
  permissions: [],
  compatibility: { imrabo: '>=0.1.0' },
};
describe('definePlugin', () => {
  it('returns a valid plugin definition', () => {
    const lifecycle = { onEnable: async () => {} };
    expect(definePlugin({ manifest, lifecycle })).toEqual({ manifest, lifecycle });
  });
  it('rejects a manifest with an unsupported permission', () => {
    expect(() =>
      definePlugin({
        manifest: { ...manifest, permissions: ['unsafe:root'] } as never,
        lifecycle: {},
      }),
    ).toThrow(/Invalid plugin manifest/);
  });
});
