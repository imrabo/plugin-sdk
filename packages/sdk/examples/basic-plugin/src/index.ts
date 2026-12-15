import { definePlugin, type PluginContext } from '@imrabo/plugin-sdk';
export const plugin = definePlugin({
  manifest: {
    manifestVersion: 1,
    id: 'com.example.hello',
    name: 'Hello Plugin',
    version: '1.0.0',
    description: 'A minimal ImRabo plugin example',
    publisher: { name: 'Example' },
    runtime: { type: 'node', entry: 'dist/index.js', protocol: 'imrabo-plugin-v1' },
    permissions: ['commands:register'],
    compatibility: { imrabo: '>=0.1.0' },
  },
  lifecycle: {
    async onEnable(context: PluginContext) {
      context.logger.info('Hello plugin enabled');
      context.commands.register({
        id: 'com.example.hello.greet',
        name: 'Greet',
        description: 'Return a greeting',
        inputSchema: { type: 'object', properties: {} },
        async execute() {
          return { message: 'Hello from ImRabo' };
        },
      });
    },
  },
});
