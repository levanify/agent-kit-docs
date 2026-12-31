# Kanban

A project board for people and agents with priorities, due dates, checklists, and sprint cycles.

[Source](https://github.com/levanify/agent-kanban-sdk) · [v%kanban%](https://github.com/levanify/agent-kanban-sdk/releases/tag/v%kanban%) · Node 26 · port 4600 (or 4610 alongside Agent Kit) · [Full reference](/reference/sdks/kanban)

**Use Kanban when** your team plans work as structured tasks. For general-purpose lists and custom schemas, use [Tables](./tables).

[Get started](https://github.com/levanify/agent-kanban-sdk#try-it-locally) · [API, tools, and storage](https://github.com/levanify/agent-kanban-sdk/blob/main/docs/api.md)

## Core concepts

| Concept | Description |
| --- | --- |
| **Project** | A board with its own columns and task key prefix (such as `WEB-12`) |
| **Task** | An epic, story, bug, or subtask with an assignee, due date, and blockers |
| **Column** | A workflow stage, with an optional WIP limit |
| **Cycle** | A time-boxed period with a start and end date |
| **Inbox** | Tasks assigned to you and comments on your tasks |

## Good to know

- Everyone in an organization can view and edit its projects. Project creators and admins can modify columns.
- Agents read a project and include its `revision` on writes—if someone else edited it first, the write is rejected.
- Tasks can link to CRM deals, Office files, or Sites through Agent Kit. Anyone clicking a link must have permission to view the linked item.

## Limitations

- Several copies of the server need a [Postgres server](/integrate/data). The built-in database is for one.
- Blocking links are informational only—a blocked task can still be closed.
