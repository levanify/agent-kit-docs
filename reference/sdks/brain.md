---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: e64c83e76a2c11e9 -->

# Brain: everything it offers

Version 0.6.0: 7 tools, 51 endpoints, 94 functions, 20 commands, 14 panels. [About Brain](/sdks/brain)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-brain-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `brain_`.

| | |
| --- | --- |
| `search` | Find what the team knows: claims with their sources, matching passages of the original emails, meetings and documents, and the people, companies and projects involved. |
| `entities` | What this brain knows by name: the kinds of thing it keeps apart and what each means, and the people, companies, projects, topics and others of each kind, with their other names, in how many documents they are and when last. |
| `open` | Use id for one record, or ids for up to four distinct source IDs. |
| `related` | Walk the graph. |
| `feed` | Give the brain originals to keep: emails, meeting notes or transcripts, documents, or a note of who met whom. |
| `feeding_plan` | For scheduled or requested feeding runs. |
| `correct` | When the user says something the brain claims is wrong or out of date. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `PATCH /v1/brains/:brain`
- `POST /v1/brains/:brain/switches`
- `DELETE /v1/brains/:brain`
- `GET /v1/brains/:brain/sharing`
- `POST /v1/brains/:brain/sharing`
- `DELETE /v1/brains/:brain/sharing`
- `GET /v1/brains/:brain/overview`
- `POST /v1/brains/:brain/search`
- `POST /v1/brains/:brain/every`
- `POST /v1/brains/:brain/open`
- `GET /v1/brains/:brain/open/:id`
- `GET /v1/brains/:brain/related`
- `GET /v1/brains/:brain/entities`
- `GET /v1/brains/:brain/graph`
- `GET /v1/brains/:brain/sources`
- `GET /v1/brains/:brain/skills`
- `GET /v1/brains/:brain/gaps`
- `DELETE /v1/brains/:brain/gaps/:id`
- `GET /v1/brains/:brain/terms`
- `POST /v1/brains/:brain/terms`
- `POST /v1/brains/:brain/relabel`
- `POST /v1/brains/:brain/feed`
- `POST /v1/brains/:brain/files`
- `GET /v1/brains/:brain/sources/:id/file`
- `GET /v1/brains/:brain/sources/:id/linked`
- `DELETE /v1/brains/:brain/sources/:id`
- `DELETE /v1/brains/:brain/claims/:id`
- `GET /v1/brains/:brain/look`
- `GET /v1/brains/:brain/policies`
- `PUT /v1/brains/:brain/policies/:whose`
- `POST /v1/brains/:brain/allow`
- `POST /v1/brains/:brain/claims/:id/correct`
- `GET /v1/brains/:brain/rules`
- `POST /v1/brains/:brain/rules`
- `DELETE /v1/brains/:brain/rules/:id`
- `GET /v1/brains/:brain/review`
- `POST /v1/brains/:brain/review`
- `GET /v1/brains/:brain/entities/:id/merged`
- `POST /v1/brains/:brain/entities/:id/separate`
- `POST /v1/brains/:brain/tend`
- `GET /v1/brains/:brain/export`
- `GET /healthz`
- `GET /files/:token`
- `POST /files/:token`
- `PUT /files/:token`
- `GET /v1/me`
- `GET /v1/connecting`
- `GET /v1/brains`
- `POST /v1/brains`
- `ALL /mcp/:brain?`
- `GET /*`

## Functions

What the packages export.

- `AnalysisTemplate`
- `BatchInput`
- `Brain`
- `Brain.addRule`
- `Brain.addTerm`
- `Brain.allow`
- `Brain.closeGap`
- `Brain.correct`
- `Brain.decide`
- `Brain.delete`
- `Brain.directory`
- `Brain.entities`
- `Brain.erase`
- `Brain.every`
- `Brain.export`
- `Brain.feed`
- `Brain.feedFile`
- `Brain.file`
- `Brain.gaps`
- `Brain.graph`
- `Brain.known`
- `Brain.link`
- `Brain.linked`
- `Brain.look`
- `Brain.may`
- `Brain.merged`
- `Brain.open`
- `Brain.openMany`
- `Brain.organises`
- `Brain.outlines`
- `Brain.overview`
- `Brain.policies`
- `Brain.ranRule`
- `Brain.relabel`
- `Brain.related`
- `Brain.removeClaim`
- `Brain.removeRule`
- `Brain.review`
- `Brain.rules`
- `Brain.search`
- `Brain.separate`
- `Brain.setPolicy`
- `Brain.sharing`
- `Brain.skills`
- `Brain.sources`
- `Brain.tend`
- `Brain.terms`
- `Brain.turn`
- `Brain.update`
- `BrainError`
- `BrainInput`
- `ClaimStatus`
- `CoveragePlan`
- `Decision`
- `EveryInput`
- `FeedInput`
- `Filter`
- `LookInput`
- `MAX_SOURCE_CHARS`
- `PolicyInput`
- `RANK`
- `Role`
- `RuleInput`
- `SCOPE`
- `SearchInput`
- `SourceKind`
- `SourceMetadata`
- `Switches`
- `TRUST`
- `TermInput`
- `VERSION`
- `analysisWorkspace`
- `coverage`
- `createApp`
- `createBrain`
- `docParser`
- `embedderFrom`
- `filesFrom`
- `listBrains`
- `localOcr`
- `mcpServer`
- `openBrain`
- `openDb`
- `organiserFrom`
- `planFromInventory`
- `projectOf`
- `readFileAs`
- `researchWorkspace`
- `searchLinked`
- `searchVariants`
- `skillFile`
- `startWorker`
- `systemCaller`
- `trustName`

## Commands

What you can run in a terminal.

| | |
| --- | --- |
| `serve` |  |
| `brains` |  |
| `create` |  |
| `connect` |  |
| `feed` | Give the brain originals to keep: emails, meeting notes or transcripts, documents, or a note of who met whom. |
| `rule` |  |
| `rules` |  |
| `tend` |  |
| `labels` |  |
| `facts` |  |
| `relabel` |  |
| `search` | Find what the team knows: claims with their sources, matching passages of the original emails, meetings and documents, and the people, companies and projects involved. |
| `open` | Use id for one record, or ids for up to four distinct source IDs. |
| `gaps` |  |
| `review` |  |
| `approve` |  |
| `reject` |  |
| `fetch` |  |
| `export` |  |
| `erase` |  |

## Panels

What a chat app can show beside the conversation, and what works in it.

- `Brain`
- `page ""`
- `page "map"`
- `page "things"`
- `page "thing"`
- `page "sources"`
- `page "filters"`
- `page "source"`
- `page "feeding"`
- `page "review"`
- `page "skill"`
- `page "settings"`
- `your brains`
- `agents`
