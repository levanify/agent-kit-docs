---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: c95dcaf38a5cf6f3 -->

# Harness: everything it offers

Version 0.5.0: 21 endpoints, 61 functions, 4 commands. [About Harness](/sdks/harness)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-harness-sdk/blob/main/catalogue.json) names them.

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /health`
- `GET /healthz`
- `GET /v1/me`
- `GET /v1/models`
- `GET /v1/products`
- `GET /v1/keys`
- `PUT /v1/keys`
- `DELETE /v1/keys/:type`
- `GET /v1/connections`
- `PUT /v1/connections/:name`
- `DELETE /v1/connections/:name`
- `GET /v1/conversations`
- `POST /v1/conversations`
- `GET /v1/conversations/:id`
- `PATCH /v1/conversations/:id`
- `DELETE /v1/conversations/:id`
- `POST /v1/conversations/:id/messages`
- `GET /v1/conversations/:id/images/:image`
- `POST /v1/conversations/:id/interrupt`
- `POST /v1/conversations/:id/requests/:request`
- `GET /v1/conversations/:id/events`

## Functions

What the packages export.

### `harness-core:`

- `Engine`
- `Engine.recover`
- `Engine.createConversation`
- `Engine.getConversation`
- `Engine.listConversations`
- `Engine.updateConversation`
- `Engine.deleteConversation`
- `Engine.send`
- `Engine.answer`
- `Engine.interrupt`
- `Engine.image`
- `Engine.idle`
- `Engine.events`
- `Engine.close`
- `HarnessError`
- `SessionLost`
- `isLogEvent`
- `memoryStore`
- `effortFor`
- `modelFor`
- `applyEvent`

### `harness-adapters:`

- `claudeHarness`
- `codexHarness`
- `antigravityHarness`
- `localHarnesses`
- `localFolders`
- `startGateway`
- `dockerSandbox`
- `sandboxed`

### `harness-server:`

- `createApp`
- `createHarnessServer`
- `createVault`
- `openDatabase`
- `projectOf`
- `postgresStore`
- `bucketFrom`

### `harness-client:`

- `createHarnessClient`
- `HarnessClientError`
- `applyEvent`
- `imageFrom`
- `createHarnessClient().me`
- `createHarnessClient().models`
- `createHarnessClient().keys`
- `createHarnessClient().putKey`
- `createHarnessClient().removeKey`
- `createHarnessClient().connections`
- `createHarnessClient().putConnection`
- `createHarnessClient().removeConnection`
- `createHarnessClient().products`
- `createHarnessClient().conversations`
- `createHarnessClient().createConversation`
- `createHarnessClient().conversation`
- `createHarnessClient().updateConversation`
- `createHarnessClient().deleteConversation`
- `createHarnessClient().send`
- `createHarnessClient().answer`
- `createHarnessClient().image`
- `createHarnessClient().interrupt`
- `createHarnessClient().events`

### `harness-client/react:`

- `useConversation`
- `useImage`

## Commands

What you can run in a terminal.

- `pnpm start`
- `pnpm chat`
- `pnpm install-antigravity`
- `pnpm build-sandbox`
