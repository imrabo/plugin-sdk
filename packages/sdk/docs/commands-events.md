# Commands and events

## Commands

Commands are namespaced by plugin ID. IDs must remain stable between compatible releases. A command declares a JSON input schema and returns JSON-serializable data. The host validates input before dispatch and output after completion.

A plugin can register commands only when the relevant permission is approved. The host must reject duplicate command IDs, undeclared registrations and calls to disabled plugins.

## Events

Event handlers receive validated JSON payloads. The registration method returns a disposer. The host calls all disposers during disable, crash recovery and uninstall.

## Cancellation and timeouts

Long-running command handlers receive an AbortSignal. The host owns timeout values and aborts work when the caller cancels, plugin is disabled or runtime shuts down.

Do not put secret values, raw credential objects or privileged native handles in event payloads.
