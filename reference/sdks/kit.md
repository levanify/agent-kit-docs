---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 03961a25d405e855 -->

# Agent Kit: everything it offers

Version 0.2.0: 3 tools, 3 endpoints, 17 functions, 1 command, 1 panel. [About Agent Kit](/integrate/kit)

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

### `@agent-kit/product`

- `readContract`
- `contractOf`
- `itemsOf`

### `@agent-kit/product/check`

- `inspect`
- `differences`
- `checkContract`

### `@agent-kit/product/panel`

- `PREFIX_META`
- `toolName`

### `@agent-kit/product/page`

- `panelPage`

### `@agent-kit/product/testing`

- `showPanel`

### `@agent-kit/database`

- `openDatabase`
- `roleStep`
- `isSqlite`
- `FILES_STEP`
- `openFiles`
- `bucketFrom`

### `@agent-kit/database/testing`

- `testDatabase`

## Commands

What you can run in a terminal.

- `pnpm plugins`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `kit_home`
