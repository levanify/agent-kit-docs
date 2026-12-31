# Brain

A shared knowledge base for your team. Feed it emails, meeting notes, and documents, and any agent can query it and cite the original sources.

[Source](https://github.com/levanify/agent-brain-sdk) · [v%brain%](https://github.com/levanify/agent-brain-sdk/releases/tag/v%brain%) · Node 26 · port 4747 · [Full reference](/reference/sdks/brain)

**Use Brain when** answers are scattered across documents, threads, and inboxes. For personal context that agents learn about one individual, use [Memory](./memory).

[Get started](https://github.com/levanify/agent-brain-sdk#try-it) · [Integrate in your app](https://github.com/levanify/agent-brain-sdk/blob/main/docs/integrate.md) · [Scheduled ingestion](https://github.com/levanify/agent-brain-sdk#feed-it-on-a-schedule) · [Research and scans](https://github.com/levanify/agent-brain-sdk/blob/main/docs/analysis.md) · [Host for a team](https://github.com/levanify/agent-brain-sdk#host-it-for-a-team)

## With and without a model

Full-text and semantic search work without an AI model key. With a model key configured, a brain owner can also enable automatic **labels** (people, companies, topics) and **facts** (dated statements linked to their sources). Each brain toggles these independently.

## Roles and permissions

| Role | Search & ask | Ingest & correct | Share, configure & delete |
| --- | --- | --- | --- |
| Viewer | Yes | | |
| Editor | Yes | Yes | |
| Owner | Yes | Yes | Yes |

Agents can only search, ingest, and correct—even when acting for an owner.

::: warning Everyone with access sees everything in a brain
Brain doesn't inherit permissions from the original email or document. If two groups shouldn't see the same sources, create separate brains.
:::

## Good to know

- Pass a stable `key` for every item you ingest so re-ingesting the same document is a safe no-op.
- Search returns the most relevant excerpts, and agents can open up to four full originals at once to verify before answering.
- Connect [Doc Parser](./doc-parser) to ingest scanned PDFs and document photos.
- A Postgres server for Brain needs [pgvector](/integrate/data#use-a-postgres-server). The original files are in a folder beside it, or [in a bucket](/integrate/data#files).

## Limitations

- No built-in connectors for Microsoft 365 or Google Workspace—team members' agents handle ingestion.
- Apps and agents can't create a new brain on a user's behalf; a person creates it once in the UI.
