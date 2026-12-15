import Ajv, { type ErrorObject } from 'ajv';
import addFormats from 'ajv-formats';
import schema from '../schemas/plugin.schema.json' with { type: 'json' };
import type { PluginManifest } from './types.js';

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile<PluginManifest>(schema);
export function validatePluginManifest(input: unknown): { valid: boolean; errors: string[] } {
  const valid = validate(input);
  return { valid, errors: (validate.errors ?? []).map(formatError) };
}
function formatError(error: ErrorObject): string {
  return `${error.instancePath || '/'} ${error.message ?? 'is invalid'}`;
}
