import type { PluginLifecycle, PluginManifest } from './types.js';
import { validatePluginManifest } from './manifest.js';
export interface PluginDefinition {
  manifest: PluginManifest;
  lifecycle: PluginLifecycle;
}
export function definePlugin(definition: PluginDefinition): PluginDefinition {
  const result = validatePluginManifest(definition.manifest);
  if (!result.valid) throw new Error(`Invalid plugin manifest: ${result.errors.join('; ')}`);
  return definition;
}
