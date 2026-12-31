# Kanban

A project board for people and agents, with priorities, deadlines, checklists and cycles.

[Source](https://github.com/levanify/agent-kanban-sdk) · [v%kanban%](https://github.com/levanify/agent-kanban-sdk/releases/tag/v%kanban%) · Node 26 · port 4600, or 4610 beside Agent Kit · [everything it offers](/reference/sdks/kanban)

**Use it when** a team plans work as tasks. For other lists of things, take [Tables](./tables).

[Start it](https://github.com/levanify/agent-kanban-sdk#try-it-locally) · [API, tools and storage](https://github.com/levanify/agent-kanban-sdk/blob/main/docs/api.md)

## The parts

| | |
| --- | --- |
| **Project** | One board with its own columns. Tasks are numbered with its key, such as `WEB-12` |
| **Task** | An epic, story, bug or subtask, with who does it, when, and what blocks it |
| **Column** | A step of the work, with an optional limit |
| **Cycle** | A period with a start and an end |
| **Inbox** | What was given to you, and comments on your tasks |

## Good to know

- Everybody in an organization can read and change its projects. Whoever made a project, or an administrator, changes its columns.
- An agent reads a project and sends its `revision` with the change. If somebody was faster, the change is refused.
- A task can link to a deal, a file or a site through Kit. Whoever opens the link needs access to what it points at.

## Limits

- One server for the same projects.
- A blocked task can still be closed. The link only informs.
