---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 11b54b67dadae4dd -->

# CRM: everything it offers

Version 0.5.1: 16 tools, 14 endpoints, 55 functions, 11 commands, 1 panel. [About CRM](/sdks/crm)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-crm-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `crm_`.

| | |
| --- | --- |
| `search` | List one collection, or search it for words from the name, company, email or notes, in any order and without accents. |
| `get` | Read a single current record including its version. |
| `get_context` | Prepare a brief for a person, company or deal. |
| `history` | Inspect edits and earlier versions. |
| `settings` | Get identity, workspace members and valid stages. |
| `follow_ups` | List actionable, unsnoozed tasks by due date. |
| `create_company` | Create a company in the current workspace. |
| `create_person` | Create a person in the current workspace. |
| `create_deal` | Create a deal in the current workspace. |
| `create_task` | Create a task in the current workspace. |
| `log_interaction` | Create a interaction with an optional atomic followUp. |
| `update_company` | Edit only the requested fields. |
| `update_person` | Edit only the requested fields. |
| `update_deal` | Edit only the requested fields. |
| `update_interaction` | Edit only the requested fields. |
| `update_task` | Edit only the requested fields. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /`
- `GET /assets/:file`
- `GET /health`
- `GET /openapi.json`
- `POST /mcp`
- `GET /v1/me`
- `GET /v1/workspace`
- `POST /v1/import`
- `GET /v1/:kind`
- `POST /v1/:kind`
- `GET /v1/:kind/:id`
- `PATCH /v1/:kind/:id`
- `GET /v1/:kind/:id/context`
- `GET /v1/:kind/:id/history`

## Functions

What the packages export.

### `agent-crm-sdk`

- `CrmClient`
- `CrmClient.request`
- `CrmClient.me`
- `CrmClient.workspace`
- `CrmClient.list`
- `CrmClient.get`
- `CrmClient.create`
- `CrmClient.update`
- `CrmClient.context`
- `CrmClient.history`
- `CrmClient.importPeople`
- `CrmError`
- `REFUSALS`
- `changes`
- `channels`
- `closed`
- `day`
- `filters`
- `isKind`
- `kinds`
- `linksOf`
- `lost`
- `openTasks`
- `schemas`
- `search`
- `templates`

### `agent-crm-sdk/react`

- `Avatar`
- `Board`
- `Queue`
- `Timeline`
- `initials`
- `money`
- `shortDate`

### `agent-crm-sdk/schema`

- `changes`
- `channels`
- `closed`
- `day`
- `filters`
- `isKind`
- `kinds`
- `linksOf`
- `lost`
- `openTasks`
- `schemas`
- `templates`

### `agent-crm-sdk/effect`

- `ContextOf`
- `Everything`
- `History`
- `Imported`
- `ListOf`
- `Myself`
- `RowOf`
- `NoAnswer`
- `Refused`
- `call`

## Commands

What you can run in a terminal.

- `pnpm start`
- `pnpm demo`
- `pnpm member list`
- `pnpm member role`
- `pnpm member add`
- `pnpm member rotate`
- `pnpm member revoke`
- `pnpm mcp`
- `pnpm backup`
- `pnpm privacy review`
- `pnpm privacy restrict`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `get`
