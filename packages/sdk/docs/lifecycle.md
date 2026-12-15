# Plugin lifecycle

The desktop host controls all state transitions. A plugin cannot enable, disable or uninstall itself.

## States

- installed: package has been validated and copied into the managed extension directory.
- enabled: host has started the runtime and accepted its registrations.
- disabled: no new invocation is accepted; subscriptions and registrations are removed.
- failed: activation or runtime health checks failed. The host records a structured error.
- uninstalling: host is stopping work and removing package files.

## Hook order

1. Discover manifest and validate schema.
2. Verify archive integrity, safe paths and host compatibility.
3. Install package files.
4. Display declared permissions and collect user approval.
5. Start the isolated runtime and provide a constrained context.
6. Call onInstall once after first successful installation.
7. Call onEnable after the host has registered a valid context.
8. On disable, stop new calls, abort in-flight work, unregister commands/events and call onDisable.
9. On update, stop old runtime, migrate package data with onUpdate and activate the new version.
10. On uninstall, call onUninstall, remove executable files and preserve user data unless the user explicitly elects to delete it.

## Hook requirements

Hooks should be idempotent where practical, bounded by host timeouts and safe to retry according to their documented semantics. A failed onEnable must trigger cleanup. The host must dispose event subscriptions even when a plugin throws.

The SDK does not implement runtime scheduling, IPC or sandboxing.
