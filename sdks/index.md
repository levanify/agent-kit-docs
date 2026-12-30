# SDKs at a glance

These links open the standalone releases. Check [demo versions and upgrade notes](/project/releases) before updating an existing workspace.

| SDK | In one sentence | Runs on | Its data | Version |
| --- | --- | --- | --- | --- |
| [Access](./access) | One sign-in, sharing and agent permissions for all products | Node | SQLite or Postgres | [v0.2.3](https://github.com/levanify/agent-access-sdk/releases/tag/v0.2.3) |
| [Harness](./harness) | Claude, GPT and Gemini in one conversation | Node | SQLite | [v0.3.0](https://github.com/levanify/agent-harness-sdk/releases/tag/v0.3.0) |
| [Brain](./brain) | What a team knows, with sources | Node | built in, or Postgres | [v0.4.0](https://github.com/levanify/agent-brain-sdk/releases/tag/v0.4.0) |
| [Memory](./memory) | One memory for each person, shared by their agents | Node | built in, or Postgres | [v0.8.0](https://github.com/levanify/agent-memory-sdk/releases/tag/v0.8.0) |
| [Tables](./tables) | Records, views, forms and workflows | Node | SQLite | [v0.8.0](https://github.com/levanify/agent-tables-sdk/releases/tag/v0.8.0) |
| [Office](./office) | Spreadsheets, documents and slides | **Bun 1.5.0** | Postgres 16 | [v0.1.0-beta.11](https://github.com/levanify/agent-office-sdk/releases/tag/v0.1.0-beta.11) |
| [Whiteboard](./whiteboard) | Boards to draw on together | Node | SQLite | [v0.6.0](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v0.6.0) |
| [Sites](./sites) | Small websites with their own data | Node or Cloudflare | SQLite or Postgres | [v0.4.0](https://github.com/levanify/agent-sites-sdk/releases/tag/v0.4.0) |
| [Doc Parser](./doc-parser) | Files into text | Docker | keeps nothing | [v0.2.0](https://github.com/levanify/agent-doc-parser-sdk/releases/tag/v0.2.0) |
| [Kanban](./kanban) | Create a task and check links as a second viewer | Node | SQLite | [v0.2.0](https://github.com/levanify/agent-kanban-sdk/releases/tag/v0.2.0) |
| [CRM](./crm) | Reopen a deal with the current team permissions | Node | SQLite | [v0.2.0](https://github.com/levanify/agent-crm-sdk/releases/tag/v0.2.0) |
| [Video](./video) | Start a render and poll its original job | Node | SQLite | [v0.2.0](https://github.com/levanify/agent-video-sdk/releases/tag/v0.2.0) |
| [Mail](./mail) | Review a draft in the standalone private beta | Node | SQLite | [v0.1.0-beta.1](https://github.com/levanify/agent-mail-sdk/releases/tag/v0.1.0-beta.1) |

[Agent Kit](/integrate/managed) provides the managed MCP endpoint. CRM requires repository access. Mail is a separate private beta. Access, Harness and Doc Parser support the product servers.

## What they share

- **You choose where to run them.** Review the model providers, identity services and external tools you connect before sharing sensitive records.
- **They work without an AI key.** A key adds the chat in Harness, organising in Brain, facts in Memory and AI fields in Tables.
- **The same choices for who comes in.** An owner key for you alone, Access for a team, or the sign-in of your own app.
- **Choose the correct endpoint.** In managed mode, clients use Kit’s `/mcp`. Kit routes to product endpoints, including CRM’s `/kit/mcp`. Standalone HTTP clients and routes vary by SDK. Harness consumes MCP tools. Access and Doc Parser provide support services. Mail offers an HTTP client and has no MCP endpoint yet.
- **Use a versioned checkout.** [Memory](./memory) also provides an installable package with each release.
