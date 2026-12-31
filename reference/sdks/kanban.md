---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 6c991017f17e3577 -->

# Kanban: everything it offers

Version 0.3.0: 11 tools, 18 endpoints, 45 functions, 2 commands, 28 panels. [About Kanban](/sdks/kanban)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-kanban-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `kanban_`.

| | |
| --- | --- |
| `projects` | Find active projects by name or key. |
| `task` | Read one task with the current project revision. |
| `workspace` | List projects, organization members and your permissions. |
| `members` | Find eligible assignees by name. |
| `inbox` | Latest 100 notifications for the signed-in person. |
| `markRead` | Mark your notifications read through an inclusive ID. |
| `project` | Read a project, ordered tasks, columns, cycles and saved views. |
| `search` | Find matching tasks across active projects or in one project. |
| `metrics` | Count tasks, estimates, overdue and blocked work and average cycle hours. |
| `history` | Read activity in revision order, after an exclusive revision. |
| `commit` | Apply ordered edits atomically. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /favicon.ico`
- `GET /app.js`
- `GET /style.css`
- `GET /`
- `POST /api/me`
- `POST /mcp`
- `POST /api/projects`
- `POST /api/task`
- `POST /api/workspace`
- `POST /api/members`
- `POST /api/inbox`
- `POST /api/markRead`
- `POST /api/project`
- `POST /api/search`
- `POST /api/metrics`
- `POST /api/history`
- `POST /api/commit`
- `POST /api/people`

## Functions

What the packages export.

### `Kanba`

- `Kanban`

### `KanbanErro`

- `KanbanError`

### `requireTha`

- `requireThat`

### `chang`

- `change`

### `edi`

- `edit`

### `filter`

- `filters`
- `text`
- `column`
- `kind`
- `priority`
- `assignee`
- `label`
- `cycle`
- `parent`
- `blocked`
- `overdue`
- `archived`
- `dueBy`
- `closed`

### `i`

- `id`

### `ke`

- `key`

### `default`

- `defaults`

### `selec`

- `select`

### `repor`

- `report`

### `Kanban.clos`

- `Kanban.close`

### `Kanban.fo`

- `Kanban.for`

### `workspace.ge`

- `workspace.get`

### `workspace.commi`

- `workspace.commit`

### `workspace.concern`

- `workspace.concerns`

### `workspace.unrea`

- `workspace.unread`

### `workspace.inbo`

- `workspace.inbox`

### `workspace.markRea`

- `workspace.markRead`

### `workspace.lis`

- `workspace.list`

### `workspace.searc`

- `workspace.search`

### `workspace.histor`

- `workspace.history`

### `edit`

- `createProject`
- `configure`
- `saveCycle`
- `saveView`
- `deleteView`
- `create`
- `update`
- `move`
- `archive`
- `comment`

## Commands

What you can run in a terminal.

- `agent-kanban`
- `agent-kanban --demo`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `Kanban project`
- `page activity`
- `page add`
- `page addCol`
- `page agents`
- `page archive`
- `page close`
- `page cycle`
- `page filters`
- `page hideProject`
- `page hideTask`
- `page inbox`
- `page menu`
- `page mine`
- `page new`
- `page project`
- `page refresh`
- `page remove`
- `page reset`
- `page restoreProject`
- `page saveView`
- `page seen`
- `page settings`
- `page step`
- `page tab`
- `page task`
- `page up`
- `page view`
