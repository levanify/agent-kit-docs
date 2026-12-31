---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 54d77dd6f9d38735 -->

# Brain: everything it offers

Version 0.5.0: 7 tools, 51 endpoints, 94 functions, 20 commands, 14 panels. [About Brain](/sdks/brain)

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

### `AnalysisTemplat`

- `AnalysisTemplate`

### `BatchInpu`

- `BatchInput`

### `Brai`

- `Brain`

### `Brain.addRul`

- `Brain.addRule`

### `Brain.addTer`

- `Brain.addTerm`

### `Brain.allo`

- `Brain.allow`

### `Brain.closeGa`

- `Brain.closeGap`

### `Brain.correc`

- `Brain.correct`

### `Brain.decid`

- `Brain.decide`

### `Brain.delet`

- `Brain.delete`

### `Brain.director`

- `Brain.directory`

### `Brain.entitie`

- `Brain.entities`

### `Brain.eras`

- `Brain.erase`

### `Brain.ever`

- `Brain.every`

### `Brain.expor`

- `Brain.export`

### `Brain.fee`

- `Brain.feed`

### `Brain.feedFil`

- `Brain.feedFile`

### `Brain.fil`

- `Brain.file`

### `Brain.gap`

- `Brain.gaps`

### `Brain.grap`

- `Brain.graph`

### `Brain.know`

- `Brain.known`

### `Brain.lin`

- `Brain.link`

### `Brain.linke`

- `Brain.linked`

### `Brain.loo`

- `Brain.look`

### `Brain.ma`

- `Brain.may`

### `Brain.merge`

- `Brain.merged`

### `Brain.ope`

- `Brain.open`

### `Brain.openMan`

- `Brain.openMany`

### `Brain.organise`

- `Brain.organises`

### `Brain.outline`

- `Brain.outlines`

### `Brain.overvie`

- `Brain.overview`

### `Brain.policie`

- `Brain.policies`

### `Brain.ranRul`

- `Brain.ranRule`

### `Brain.relabe`

- `Brain.relabel`

### `Brain.relate`

- `Brain.related`

### `Brain.removeClai`

- `Brain.removeClaim`

### `Brain.removeRul`

- `Brain.removeRule`

### `Brain.revie`

- `Brain.review`

### `Brain.rule`

- `Brain.rules`

### `Brain.searc`

- `Brain.search`

### `Brain.separat`

- `Brain.separate`

### `Brain.setPolic`

- `Brain.setPolicy`

### `Brain.sharin`

- `Brain.sharing`

### `Brain.skill`

- `Brain.skills`

### `Brain.source`

- `Brain.sources`

### `Brain.ten`

- `Brain.tend`

### `Brain.term`

- `Brain.terms`

### `Brain.tur`

- `Brain.turn`

### `Brain.updat`

- `Brain.update`

### `BrainErro`

- `BrainError`

### `BrainInpu`

- `BrainInput`

### `ClaimStatu`

- `ClaimStatus`

### `CoveragePla`

- `CoveragePlan`

### `Decisio`

- `Decision`

### `EveryInpu`

- `EveryInput`

### `FeedInpu`

- `FeedInput`

### `Filte`

- `Filter`

### `LookInpu`

- `LookInput`

### `MAX_SOURCE_CHAR`

- `MAX_SOURCE_CHARS`

### `PolicyInpu`

- `PolicyInput`

### `RAN`

- `RANK`

### `Rol`

- `Role`

### `RuleInpu`

- `RuleInput`

### `SCOP`

- `SCOPE`

### `SearchInpu`

- `SearchInput`

### `SourceKin`

- `SourceKind`

### `SourceMetadat`

- `SourceMetadata`

### `Switche`

- `Switches`

### `TRUS`

- `TRUST`

### `TermInpu`

- `TermInput`

### `VERSIO`

- `VERSION`

### `analysisWorkspac`

- `analysisWorkspace`

### `coverag`

- `coverage`

### `createAp`

- `createApp`

### `createBrai`

- `createBrain`

### `docParse`

- `docParser`

### `embedderFro`

- `embedderFrom`

### `filesFro`

- `filesFrom`

### `listBrain`

- `listBrains`

### `localOc`

- `localOcr`

### `mcpServe`

- `mcpServer`

### `openBrai`

- `openBrain`

### `openD`

- `openDb`

### `organiserFro`

- `organiserFrom`

### `planFromInventor`

- `planFromInventory`

### `projectO`

- `projectOf`

### `readFileA`

- `readFileAs`

### `researchWorkspac`

- `researchWorkspace`

### `searchLinke`

- `searchLinked`

### `searchVariant`

- `searchVariants`

### `skillFil`

- `skillFile`

### `startWorke`

- `startWorker`

### `systemCalle`

- `systemCaller`

### `trustNam`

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
