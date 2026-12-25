export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };

export type PluginStatus = 'installed' | 'enabled' | 'disabled' | 'failed' | 'uninstalling';
export type PluginPlatform = 'linux' | 'windows' | 'macos';
export type PluginPermission =
  | 'storage:read'
  | 'storage:write'
  | 'commands:register'
  | 'events:subscribe'
  | `network:${string}`
  | `credentials:${string}`;

export interface PluginPublisher {
  name: string;
  url?: string;
  email?: string;
}
export interface PluginRuntime {
  type: 'node';
  entry: string;
  protocol: 'imrabo-plugin-v1';
}
export interface PluginCompatibility {
  imrabo: string;
  platforms?: PluginPlatform[];
}
export interface PluginRepository {
  type: 'git';
  url: string;
  defaultRef?: string;
}
export interface IntegrationPublishing {
  /** ImRabo listing visibility; this does not change Git repository access. */
  visibility?: 'public' | 'private';
  showPublisher?: boolean;
}
export interface PluginManifest {
  manifestVersion: 1;
  id: string;
  name: string;
  version: string;
  description: string;
  publisher: PluginPublisher;
  repository?: PluginRepository;
  publishing?: IntegrationPublishing;
  runtime: PluginRuntime;
  permissions: PluginPermission[];
  compatibility: PluginCompatibility;
}
export interface PluginMetadata {
  id: string;
  name: string;
  version: string;
  publisher: PluginPublisher;
}
export interface PluginLogger {
  debug(message: string, context?: Record<string, JsonValue>): void;
  info(message: string, context?: Record<string, JsonValue>): void;
  warn(message: string, context?: Record<string, JsonValue>): void;
  error(message: string, context?: Record<string, JsonValue>): void;
}
export interface PluginCommandDefinition<TInput extends JsonValue = JsonValue> {
  id: string;
  name: string;
  description: string;
  inputSchema: Record<string, JsonValue>;
  execute(input: TInput, signal?: AbortSignal): Promise<JsonValue>;
}
export interface PluginCommandRegistry {
  register(command: PluginCommandDefinition): void;
  unregister(commandId: string): void;
}
export interface PluginEventRegistry {
  on<T extends JsonValue>(
    eventName: string,
    handler: (payload: T) => void | Promise<void>,
  ): () => void;
}
export interface PluginStorage {
  get<T extends JsonValue>(key: string): Promise<T | undefined>;
  set<T extends JsonValue>(key: string, value: T): Promise<void>;
  delete(key: string): Promise<void>;
}
export interface PluginSettings {
  get<T extends JsonValue>(key: string): Promise<T | undefined>;
  set<T extends JsonValue>(key: string, value: T): Promise<void>;
}
export interface PluginContext {
  plugin: PluginMetadata;
  logger: PluginLogger;
  commands: PluginCommandRegistry;
  events: PluginEventRegistry;
  storage: PluginStorage;
  settings: PluginSettings;
  host: { version: string; platform: PluginPlatform };
}
export interface PluginLifecycle {
  onInstall?(context: PluginContext): Promise<void>;
  onEnable?(context: PluginContext): Promise<void>;
  onDisable?(context: PluginContext): Promise<void>;
  onUninstall?(context: PluginContext): Promise<void>;
  onSettingsChanged?(context: PluginContext, settings: Record<string, JsonValue>): Promise<void>;
  onUpdate?(context: PluginContext, previousVersion: string): Promise<void>;
}
export interface PluginError {
  code: string;
  message: string;
  retryable?: boolean;
  details?: Record<string, JsonValue>;
}
export interface PluginResult<T extends JsonValue = JsonValue> {
  success: boolean;
  data?: T;
  error?: PluginError;
}
