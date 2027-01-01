# Releases and upgrades

Each SDK is versioned and released independently. Here are the versions covered by this documentation:

| Component | Version | Summary |
| --- | --- | --- |
| [Agent Kit](/integrate/kit) | [%kit%](https://github.com/levanify/agent-kit/releases/tag/v%kit%) | Single MCP address for agents |
| [Access](/sdks/access) | [%access%](https://github.com/levanify/agent-access-sdk/releases/tag/v%access%) | Single sign-in, products, and permits |
| [Harness](/sdks/harness) | [%harness%](https://github.com/levanify/agent-harness-sdk/releases/tag/v%harness%) | Claude, GPT, and Gemini in one conversation |
| [Brain](/sdks/brain) | [%brain%](https://github.com/levanify/agent-brain-sdk/releases/tag/v%brain%) | Shared team knowledge with citations |
| [Memory](/sdks/memory) | [%memory%](https://github.com/levanify/agent-memory-sdk/releases/tag/v%memory%) | Personal agent memory |
| [Tables](/sdks/tables) | [%tables%](https://github.com/levanify/agent-tables-sdk/releases/tag/v%tables%) | Records, views, forms, and workflows |
| [Office](/sdks/office) | [%office%](https://github.com/levanify/agent-office-sdk/releases/tag/v%office%) | Spreadsheets, documents, and slides |
| [Whiteboard](/sdks/whiteboard) | [%whiteboard%](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v%whiteboard%) | Collaborative canvases |
| [Sites](/sdks/sites) | [%sites%](https://github.com/levanify/agent-sites-sdk/releases/tag/v%sites%) | Lightweight websites |
| [Kanban](/sdks/kanban) | [%kanban%](https://github.com/levanify/agent-kanban-sdk/releases/tag/v%kanban%) | Project boards and tasks |
| [CRM](/sdks/crm) | [%crm%](https://github.com/levanify/agent-crm-sdk/releases/tag/v%crm%) | Contacts, companies, and deals |
| [Video](/sdks/video) | [%video%](https://github.com/levanify/agent-video-sdk/releases/tag/v%video%) | Short video editing and review |
| [Doc Parser](/sdks/doc-parser) | [%doc-parser%](https://github.com/levanify/agent-doc-parser-sdk/releases/tag/v%doc-parser%) | Document-to-text extraction |
| [Mail](/sdks/mail) | [%mail%](https://github.com/levanify/agent-mail-sdk/releases/tag/v%mail%) | Gmail and Outlook client (no agents) |
| [Demo](/start/quick-start) | [%demo%](https://github.com/levanify/agent-kit-demo-app/releases/tag/v%demo%) | All products wired into one app |

Each SDK's README covers installation. To check out a specific release, clone its tag:

```sh
git clone --branch v%tables% --depth 1 https://github.com/levanify/agent-tables-sdk.git
```

## The demo {#the-demo}

The [demo](/start/quick-start) and its [setup program](/start/set-up) have a version of their own. Each installs a fixed set of versions, which can be a step behind the table above. [`kit/pins.json`](https://github.com/levanify/agent-kit-demo-app/blob/main/kit/pins.json) names them.

To update a setup, stop it with `--stop`, get the new setup program, and start it again in the same folder. It copies all data to `.agent-kit/backups/` before the new versions open it.

## Upgrade {#upgrade}

1. **[Make a backup](/integrate/data#backups) of everything, and verify that you can restore it.** Many releases change the database when they start, and the older version can't read it after that.
2. Upgrade **Access first, then Kit, then the products** one at a time.
3. After each one, sign in and open something that was there before.
4. If something is wrong, [go back to the version before](/integrate/data#go-back).

### Upgrading to the releases of 1 January 2027 {#january-2027}

**Update Access before everything else.** It repairs a security fault. [Its release notes](https://github.com/levanify/agent-access-sdk/releases/tag/v%access%) say whom that concerns and what to do. Products that you have not updated yet go on working with it.

Everything is now written with [Effect](https://effect.website). Tools, documented addresses, settings, and stored data stay as they were. What is different when you run them:

- **Video changes its database.** Stop every server of the old version first. The old version doesn't start with that database afterwards. [How to go back](/integrate/data#go-back).
- **Whiteboard with an empty `HOST`** is only reachable from its own computer now. It was open to the whole network. Set `HOST=0.0.0.0` if you want that.
- **Harness with an owner key and an empty `HOST`** is only reachable from its own computer now too. Any other setting that is there but empty counts as not set.
- **Harness with a sandbox needs its image again.** Run `pnpm build-sandbox` after the update. Stop the old server before you start the new one: only one copy can run.
- **Whiteboard can take 20 seconds to stop.** Give it that long before you kill it. Its `compose.yaml` does.
- **They need a little more.** An installed Kanban takes 143 MB (57 before), Memory about 150 MB (60), and Brain about 190 MB (94). The server of Harness takes about 115 MB more than before. Office needs about 25 MB more memory, and its app loads a little slower. Small requests take a few milliseconds more.

If your own code uses the packages:

| Package | What changed |
| --- | --- |
| `@agent-access/client`, `@agent-access/cli`, `@agent-doc-parser/client` | Install `effect` beside them, in exactly the version 4.2.3. The functions that you call are the same |
| Tables, Whiteboard, Video, Brain, Memory | The `app` that you get is no longer a Hono app. It has `fetch` and `request`. Put your own routes in an app of yours, and pass it the rest |
| Office | `morePages` is a list of `{ method, path, answer }` and no longer a function that gets a Hono app. `office.http` has `fetch`, `request`, and `routes`. Call `readAs(schema, value)` instead of `parse` or `safeParse`. The classes of the server are in `@office/server/effect` |
| Harness | `harness.app` is no longer a Hono app. Call `harness.app.fetch(request)`, from any framework. Name one more file of the release in your `package.json`, `agent-kit-product`, as its [README](https://github.com/levanify/agent-harness-sdk#put-it-in-your-app) shows. Shapes such as `Message` are no longer from Zod, and keep `parse` and `safeParse` |
| Tables, Whiteboard, Kanban, CRM, Video, Brain, Memory | Input that doesn't fit no longer gives a `ZodError`, and schemas are no longer from Zod |
| `@agent-sites/core` | It is used with Effect now. `createPlatform`, `connectPeople`, and `expected` are gone |
| `@agent-kit/database` | A stand-in of your own for the database, as in a test, needs the method `query` |

Most packages also have a new entry that ends in `/effect`, for programs that use Effect themselves. The [reference](/reference/sdks/) lists them. The release notes of each repository have the rest.

### Upgrading to the releases of 31 December 2026

**Tables, Whiteboard, Harness, Kanban, CRM, Video, and Mail now keep their data in Postgres.** Usually you only have to make a backup: your data moves by itself at the first start. Read [how it moves](/integrate/data#from-sqlite) first, because that is also the moment to choose a Postgres server.

What else is different when you run them:

- **Only one process can use a built-in database.** Before, a script could work on the SQLite file while the server was running. Now that needs a Postgres server.
- **Access, Brain, Memory, and Sites open at most 5 connections to Postgres**, no longer 10. You can [set another number](/integrate/data#use-a-postgres-server).
- **Brain and Memory no longer destroy their built-in database** when two containers open it at once, for example during an update. The second one is refused.
- **Access no longer prints an `OWNER_KEY` that you set yourself.** If you ran it on your own computer with that setting, the key is in its old logs. Delete them, or set a new key.
- **Access can give a product to every new organization.** See [Permit a product for everybody](/integrate/kit#everybody).
- **Mail ties a mailbox to the organization it was connected for.** Whoever leaves that organization can't open it anymore.

If your own code uses the packages, some calls now give a promise or take an opened database:

| Package | What changed |
| --- | --- |
| Tables | `createTables` takes `database: await openStore({ url })` |
| Whiteboard | `await createWhiteboard(…)` |
| Video | `await createVideo(…)`, and `await` its `close` |
| Kanban | `await Kanban.open(place)` instead of `new Kanban(place)`. Write `await` before each call of a workspace |
| Harness | `createHarnessServer` takes an opened `database`. `sqliteStore` is now `postgresStore`. Install `agent-kit-database` from the release too |

The changelog of each repository has the rest.

### Upgrading to Office 0.3

If you run Office as before, you have nothing to do except the backup. New are files [in a bucket](/integrate/data#files), a pooler in front of the database, and a limit for connections. A new database can now be set up by a login that owns it and has `CREATEROLE`, without being a superuser.

### Upgrading to Agent Kit 0.1 and Access 0.3

Access now stores all product registrations and permits centrally, replacing the old environment variables in Kit and Access. In brief:

1. Record what `KIT_POLICY` allowed, then remove it—Access refuses to start if `KIT_POLICY` is still set.
2. Upgrade Access and Kit together. Individual products can follow afterward.
3. Mark Memory as a personal product (`pnpm agent-access update memory --kind personal`), otherwise it will be exposed to every agent granted access to work products.
4. Recreate [permits](/integrate/kit#start-it) for each product and organization.

Existing user app connections stay intact. Follow the full upgrade guides for [Access](https://github.com/levanify/agent-access-sdk/blob/main/docs/self-hosting.md#from-02-to-03) and [Kit](https://github.com/levanify/agent-kit/blob/main/docs/installation.md#upgrade).

### Upgrading to CRM 0.3

CRM now reads organizations and users directly from Access and exposes its MCP endpoint at `/mcp` on port 4620. Link every existing user who needs to keep their records **before** upgrading—the new version can't perform that migration. See the [CRM upgrade steps](https://github.com/levanify/agent-crm-sdk#upgrading).

### Upgrading from older versions

- **Tables before 0.4 and Whiteboard before 0.3** used built-in user accounts, and newer versions cannot open those databases directly. Export your bases or boards as files from the old version, then import them into the new one.
- **Office before 0.2.0** also had early builds with standalone accounts. Download your files from the old instance and upload them to a fresh database (sharing settings and edit history don't carry over).
