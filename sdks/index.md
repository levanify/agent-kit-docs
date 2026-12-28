# The nine SDKs at a glance

These links open the standalone releases. Check [demo versions and upgrade notes](/project/releases) before updating an existing workspace.

| SDK | In one sentence | Runs on | Its data | Version |
| --- | --- | --- | --- | --- |
| [Access](./access) | One sign-in, sharing and agent permissions for all products | Node | SQLite or Postgres | [v0.1.0](https://github.com/levanify/agent-access-sdk/releases/tag/v0.1.0) |
| [Harness](./harness) | Claude, GPT and Gemini in one conversation | Node | SQLite | [v0.1.0](https://github.com/levanify/agent-harness-sdk/releases/tag/v0.1.0) |
| [Brain](./brain) | What a team knows, with sources | Node | built in, or Postgres | [v0.1.0](https://github.com/levanify/agent-brain-sdk/releases/tag/v0.1.0) |
| [Memory](./memory) | One memory for each person, shared by their agents | Node | built in, or Postgres | [v0.5.0](https://github.com/levanify/agent-memory-sdk/releases/tag/v0.5.0) |
| [Tables](./tables) | Records, views, forms and workflows | Node | SQLite | [v0.4.0](https://github.com/levanify/agent-tables-sdk/releases/tag/v0.4.0) |
| [Office](./office) | Spreadsheets, documents and slides | **Bun 1.5.0** | Postgres 16 | [v0.1.0-beta.8](https://github.com/levanify/agent-office-sdk/releases/tag/v0.1.0-beta.8) |
| [Whiteboard](./whiteboard) | Boards to draw on together | Node | SQLite | [v0.3.0](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v0.3.0) |
| [Sites](./sites) | Small websites with their own data | Node or Cloudflare | SQLite or Postgres | [v0.1.0](https://github.com/levanify/agent-sites-sdk/releases/tag/v0.1.0) |
| [Doc Parser](./doc-parser) | Files into text | Docker | keeps nothing | [v0.1.0](https://github.com/levanify/agent-doc-parser-sdk/releases/tag/v0.1.0) |

Node means 22.19 or later, which is new enough for all of them. All are open source: Office under the MIT licence, the others under Apache-2.0.

## What they share

- **You choose where to run them.** Review the model providers, identity services and external tools you connect before sharing sensitive records.
- **They work without an AI key.** A key adds the chat in Harness, organising in Brain, facts in Memory and AI fields in Tables.
- **The same choices for who comes in.** An owner key for you alone, Access for a team, or the sign-in of your own app.
- **The same two doors.** MCP at `/mcp` for agents, and HTTP at `/v1` for programs. Sites has the first only. Harness has the second only. Access and Doc Parser are helpers, with clients of their own.
- **Use a versioned checkout.** [Memory](./memory) also provides an installable package with each release.
