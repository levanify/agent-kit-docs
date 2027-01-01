---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 0f118c3ab1b57b62 -->

# Agent Kit: everything it offers

Version 0.3.1: 3 tools, 3 endpoints, 159 functions, 1 command, 1 panel. [About Agent Kit](/integrate/kit)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-kit/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP.

| | |
| --- | --- |
| `kit_home` | Show recent work, or find a project, file, site, table base, whiteboard or video by name. |
| `kit_reference` | Create an opaque internal link using a qualified read tool and its exact locator fields. |
| `kit_resolve` | Open an internal link as the current viewer. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /healthz`
- `GET /.well-known/oauth-protected-resource/mcp`
- `POST /mcp`

## Functions

What the packages export.

### `@agent-kit/database`

- `FILES_STEP`
- `bucketFrom`
- `isSqlite`
- `openDatabase`
- `openFiles`
- `roleStep`

### `@agent-kit/database/testing`

- `testDatabase`

### `@agent-kit/product`

- `contractOf`
- `itemsOf`
- `readContract`

### `@agent-kit/product/check`

- `checkContract`
- `checkTools`
- `differences`
- `inspect`
- `toolDifferences`

### `@agent-kit/product/effect`

- `Conflict`
- `Ids`
- `Invalid`
- `Logs`
- `NotAllowed`
- `NotFound`
- `Reply`
- `Respond`
- `SettingsWrong`
- `SignedOut`
- `Stopping`
- `TooLarge`
- `TooMany`
- `Unavailable`
- `action`
- `actionRoutes`
- `answerLine`
- `answerMcp`
- `bridge`
- `cookie`
- `describe`
- `dropping`
- `email`
- `events`
- `explain`
- `handlerOf`
- `httpApp`
- `inputJsonSchema`
- `int`
- `isAbout`
- `isRefusal`
- `isoDate`
- `isoDateTime`
- `isoDateTimeOffset`
- `keeping`
- `makeLanes`
- `mcpRoute`
- `newId`
- `nothing`
- `oneOf`
- `openApiRoute`
- `perform`
- `problemText`
- `product`
- `reading`
- `record`
- `recorded`
- `refusal`
- `refusedTool`
- `reply`
- `respond`
- `route`
- `sameOrigin`
- `sayRefusal`
- `settings`
- `shapeIn`
- `startsWith`
- `streamed`
- `telling`
- `traceOf`
- `trimmed`
- `typedQuery`
- `undescribed`
- `url`
- `urlOf`
- `usualRefusals`
- `uuid`
- `webHandler`
- `withDefault`
- `within`

### `@agent-kit/product/effect/node`

- `files`
- `runProduct`
- `serve`
- `serveStdio`
- `textFile`

### `@agent-kit/product/effect/schema`

- `dropping`
- `email`
- `explain`
- `inputJsonSchema`
- `int`
- `isoDate`
- `isoDateTime`
- `isoDateTimeOffset`
- `keeping`
- `nothing`
- `oneOf`
- `problemText`
- `reading`
- `record`
- `shapeIn`
- `startsWith`
- `telling`
- `trimmed`
- `url`
- `urlOf`
- `uuid`
- `withDefault`

### `@agent-kit/product/effect/testing`

- `askMcp`
- `callRoute`
- `callTool`
- `contractCases`
- `listTools`

### `@agent-kit/product/html/jsx-dev-runtime`

- `Fragment`
- `jsx`
- `jsxDEV`
- `jsxs`
- `raw`

### `@agent-kit/product/html/jsx-runtime`

- `Fragment`
- `jsx`
- `jsxDEV`
- `jsxs`
- `raw`

### `@agent-kit/product/page`

- `panelPage`

### `@agent-kit/product/panel`

- `PREFIX_META`
- `toolName`

### `@agent-kit/product/testing`

- `showPanel`

### `@agent-kit/database/effect`

- `Database`
- `DatabaseErrors`
- `UniqueViolation`
- `ConstraintViolation`
- `QueryFailed`
- `DatabaseUnavailable`
- `DatabaseNotOpened`
- `LockTimeout`
- `SerializationFailure`
- `roleStep`
- `isSqlite`
- `FILES_STEP`
- `Files`
- `FileTooLarge`
- `StorageUnavailable`
- `Jobs`
- `JOBS_STEP`
- `job`
- `ChangeIdReused`
- `ONCE_STEP`
- `once`
- `receiptsIn`
- `printOf`
- `forgetReceipts`
- `bucketSettings`
- `databaseSettings`

### `@agent-kit/database/effect/testing`

- `testLayer`
- `testUrl`

## Commands

What you can run in a terminal.

- `pnpm plugins`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `kit_home`
