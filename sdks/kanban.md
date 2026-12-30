# Kanban

[Release v0.2.0](https://github.com/levanify/agent-kanban-sdk/releases/tag/v0.2.0) · [Managed architecture](/integrate/managed)

[Agent Kanban](https://github.com/levanify/agent-kanban-sdk) stores projects, tasks and events in SQLite. A standalone host can embed the SDK or expose HTTP and MCP. Kit qualifies the project tools with `kanban_`.

## Make one change safely

Read a project, choose a task and keep the returned revision. Supply that revision and a unique request ID to `kanban_commit`. On a lost response, reuse the ID with exactly the original edits. On conflict, reread the project before constructing a new edit. Verify the task with `kanban_task`.

The demo associates a task with a Tables record, a Brain source and, when available, a CRM deal. References are opaque. Viewing a task confers no access to the deal or the source. Follow the current user's link through `kit_resolve`.

## Release checks

Test the installed tarball, an empty project, stale revisions, duplicate submissions, a user with read-only access and a resource loaded in a sandbox. [Release matrix](/project/releases).
