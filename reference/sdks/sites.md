---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 85ef387f27732ca0 -->

# Sites: everything it offers

Version 0.7.0: 15 tools, 48 endpoints, 47 functions, 10 commands, 1 panel. [About Sites](/sdks/sites)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-sites-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `sites_`.

| | |
| --- | --- |
| `get_guide` | How to build a site here. |
| `list_sites` | The sites shared with this connection's person, most recently changed first, with their addresses, versions and who changed them last. |
| `get_site` | Everything about one site except file contents: files, collections and who may do what, sources and their last result, recent versions, addresses. |
| `read_files` | Read or search the files of a site. |
| `query_data` | Read documents from one collection of a site, filtered, sorted and in pages. |
| `preview_site` | Show the person a working preview of a site right here in the chat, drafts included. |
| `load_preview` | Only for the preview that preview&#95;site shows, which calls this by itself. |
| `get_download_link` | A short-lived link to a site as a .tar.gz, to work on it in your shell, back it up or move it to another server. |
| `create_site` | Make a new site from files, from a starter, or from a starter with your files on top. |
| `edit_files` | Change files of a site and save the result as a new draft version. |
| `write_data` | Create, update, replace, upsert or delete documents in a site's collections. |
| `refresh_source` | Fetch one of the site's sources now instead of waiting for its schedule, and store the result in its collection, replacing what the last fetch stored. |
| `get_upload_link` | A one-use link to send a whole folder from your shell, so the files do not pass through you. |
| `publish_site` | Make a version of a site live for everyone who can open it. |
| `trash_site` | Take a site down at once, for everyone. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /healthz`
- `POST /mcp`
- `OPTIONS /mcp`
- `GET /.well-known/oauth-protected-resource/mcp`
- `GET /transfer/:token`
- `PUT /transfer/:token`
- `POST /transfer/:token`
- `POST /transfer/import`
- `GET /open/:site`
- `POST /open/:site`
- `GET /sites/:id/sharing`
- `POST /sites/:id/sharing`
- `DELETE /sites/:id/sharing`
- `GET /`
- `GET /share.js`
- `GET /connect`
- `GET /reports`
- `GET /trash`
- `POST /trash`
- `GET /import`
- `POST /import`
- `GET /sites/:id`
- `GET /sites/:id/data/:collection`
- `POST /sites/:id do=approve-agent`
- `POST /sites/:id do=publish`
- `POST /sites/:id do=open`
- `POST /sites/:id do=close`
- `POST /sites/:id do=allow-host`
- `POST /sites/:id do=remove-host`
- `POST /sites/:id do=refresh`
- `POST /sites/:id do=secret`
- `POST /sites/:id do=delete-secret`
- `POST /sites/:id do=rename`
- `POST /sites/:id do=trash`
- `POST /sites/:id do=download`
- `GET site /_sites/client.js`
- `GET site /_sites/signin`
- `GET site /_sites/session`
- `POST site /_sites/signout`
- `GET site /_sites/report`
- `POST site /_sites/report`
- `GET site /_sites/me`
- `POST site /_sites/data`
- `GET site /_sites/data/:collection`
- `GET site /_sites/data/:collection/:id`
- `GET site /:file`
- `GET draft /:file`
- `/access/*`

## Functions

What the packages export.

### `@agent-sites/format`

- `Access`
- `AccessLevel`
- `Manifest`
- `Source`
- `TooMuchWork`
- `Work`
- `archiveLayout`
- `dataPath`
- `describeAccess`
- `findFile`
- `findPath`
- `isArchiveJunk`
- `knownJson`
- `parseJson`
- `parseManifest`
- `pathProblem`
- `readStoredManifest`
- `schemaValidator`
- `secretsUsed`
- `typeOf`

### `@agent-sites/core`

- `Blobs`
- `ConfigError`
- `Control`
- `GuardFailed`
- `LibraryFailed`
- `Outbound`
- `Settings`
- `SiteData`
- `attempt`
- `certain`
- `discard`
- `handle`
- `isLocalHost`
- `migrate`
- `need`
- `noAnswer`
- `peopleLayer`
- `providerOf`
- `readConfig`
- `refuse`
- `secret`
- `setting`
- `sqliteFailure`

### `/_sites/client.js`

- `SiteDataError`
- `batch`
- `collection`
- `me`

## Commands

What you can run in a terminal.

- `agent-sites login`
- `agent-sites list`
- `agent-sites create`
- `agent-sites pull`
- `agent-sites push`
- `agent-sites validate`
- `agent-sites export`
- `agent-sites import`
- `agent-sites move`
- `agent-sites plugin`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `preview_site`
