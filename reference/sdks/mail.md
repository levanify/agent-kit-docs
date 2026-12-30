---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: a31bf6e198f4ea8f -->

# Mail: everything it offers

Version 0.1.0: 20 endpoints, 16 functions, 3 commands. [About Mail](/sdks/mail)

Each entry has a test that fails when it breaks. [catalogue.json](https://github.com/levanify/agent-mail-sdk/blob/main/catalogue.json) names them.

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /`
- `GET /api/overview`
- `GET /app.css`
- `GET /app.js`
- `GET /oauth/:provider`
- `POST /api/:id/discard`
- `POST /api/:id/disconnect`
- `POST /api/:id/draft`
- `POST /api/:id/open`
- `POST /api/:id/send`
- `POST /api/:id/settings`
- `POST /api/:id/status`
- `POST /api/:id/sync`
- `POST /api/:id/thread`
- `POST /api/:id/update`
- `POST /api/connect`
- `POST /api/find`
- `POST /api/search`
- `POST /hooks/gmail`
- `POST /hooks/outlook`

## Functions

What the packages export.

### `agent-mail-sdk`

- `MailError`
- `account.disconnect`
- `account.drafts.discard`
- `account.drafts.save`
- `account.open`
- `account.send`
- `account.settings`
- `account.status`
- `account.sync`
- `account.thread`
- `account.update`
- `connect`
- `createMail`
- `overview`
- `search`
- `searchProvider`

## Commands

What you can run in a terminal.

- `pnpm pack:sdk`
- `pnpm preview`
- `pnpm start`
