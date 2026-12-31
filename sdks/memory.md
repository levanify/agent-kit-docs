# Memory

Personal memory for each user, shared across every agent they connect. Tell Claude Code a preference once, and Codex knows it too.

[Source](https://github.com/levanify/agent-memory-sdk) · [v%memory%](https://github.com/levanify/agent-memory-sdk/releases/tag/v%memory%) · Node 26 · port 7490 · [Full reference](/reference/sdks/memory)

**Use Memory when** you want agents to remember a person across sessions and tools. For shared team knowledge, use [Brain](./brain).

[Get started](https://github.com/levanify/agent-memory-sdk#start) · [Integrate in your agent](https://github.com/levanify/agent-memory-sdk/blob/main/docs/integrate.md) · [HTTP API](https://github.com/levanify/agent-memory-sdk/blob/main/docs/http-api.md) · [Self-hosting](https://github.com/levanify/agent-memory-sdk/blob/main/docs/self-hosting.md)

## What it stores

| Layer | Description |
| --- | --- |
| **Turns** | Every completed exchange stored verbatim with its source—no model required |
| **Facts** | Dated, single-sentence facts like *"Mia wants totals in euros"*, saved explicitly by agents or extracted from turns by a small model |
| **Brief** | A ~700-token summary injected when a new agent session begins |

Sources are ranked by trust: what you typed directly outweighs what an agent inferred, which outweighs content fetched from a web page. A lower-trust source can never overwrite a higher-trust one—you stay in control.

::: tip Separate memories per context
Each user has one personal memory plus a separate memory for each organization they belong to. An agent only accesses the memory it was authorized for. The web UI opens on **Only me** by default—switch organizations in the top-right corner to view another.
:::

## In Agent Kit

Memory is treated as a personal product. Checking **All current and future work products** won't enable it automatically—each person opts in explicitly when connecting an app.

## Limitations

- On a Postgres server, Memory needs version 16 or later with pgvector. See [Data and backups](/integrate/data).
- Memories are strictly personal and cannot be shared with other users.
- Semantic search is optimized for English; keyword search works in any language.
- Third-party chat apps don't expose raw conversation hooks, so in those apps the model decides what to save.
- See [what is proven and what is not](https://github.com/levanify/agent-memory-sdk#what-is-proven-and-what-is-not).
