---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 8c680f6435da3b16 -->

# Memory: everything it offers

Version 0.11.1: 3 tools, 28 endpoints, 14 functions, 17 commands, 1 panel. [About Memory](/sdks/memory)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-memory-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `memory_`.

| | |
| --- | --- |
| `recall` | Search what the user and their AI agents did and said before, on any platform. |
| `remember` | Save one lasting fact for all of the user's AI agents: a preference, something about the user, a project decision or deadline. |
| `forget` | Stop using a remembered fact, when the user asks for that. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /v1/brief`
- `GET /v1/clients`
- `PATCH /v1/clients/:id`
- `GET /v1/connecting`
- `POST /v1/consolidate`
- `POST /v1/events`
- `DELETE /v1/events/:id`
- `GET /v1/export`
- `GET /v1/facts`
- `POST /v1/facts`
- `DELETE /v1/facts/:id`
- `PATCH /v1/facts/:id`
- `POST /v1/facts/:id/archive`
- `POST /v1/import`
- `GET /v1/items/:id`
- `GET /v1/me`
- `POST /v1/recall`
- `DELETE /v1/sessions`
- `GET /v1/sessions`
- `GET /v1/sessions/events`
- `GET /v1/stats`
- `ALL /mcp`
- `GET /healthz`
- `GET /*`
- `GET /access/signin`
- `POST /access/signin`
- `POST /access/signout`
- `GET /.well-known/oauth-protected-resource/mcp`

## Functions

What the packages export.

- `MemoryClient`
- `MemoryHttpError`
- `conversation`
- `signIn`

### `server:`

- `Service`
- `createApp`

### `effect:`

- `connections`
- `databaseAt`
- `logTo`
- `Memories`
- `memoryApp`
- `modelsFrom`
- `readProviders`
- `SCOPES`

## Commands

What you can run in a terminal.

| | |
| --- | --- |
| `start` |  |
| `stop` |  |
| `status` |  |
| `dashboard` |  |
| `connect` |  |
| `disconnect` |  |
| `platforms` |  |
| `recall` | Search what the user and their AI agents did and said before, on any platform. |
| `remember` | Save one lasting fact for all of the user's AI agents: a preference, something about the user, a project decision or deadline. |
| `distill` |  |
| `import` |  |
| `export` |  |
| `login` |  |
| `serve` |  |
| `hook` |  |
| `help` |  |
| `--version` |  |

## Panels

What a chat app can show beside the conversation, and what works in it.

- `recall`
