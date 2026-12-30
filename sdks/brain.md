# Brain

A place for what your team knows. People feed it emails, meetings and documents, and any agent can ask it. It answers with sources, and notices when something changed.

[Source](https://github.com/levanify/agent-brain-sdk) · [v0.4.0](https://github.com/levanify/agent-brain-sdk/releases/tag/v0.4.0) · Node 22.12 · port 4747

**Use it when** answers are spread over many documents and mailboxes. For what one person's agents learned about them, use [Memory](./memory).

The [demo uses this release](/project/releases#which-code-does-the-demo-run). In a Harness chat, take the ranked source IDs from `search` and pass up to four in `open({ ids })` to read the supporting evidence.

## Start it

```sh
git clone https://github.com/levanify/agent-brain-sdk.git
cd agent-brain-sdk
pnpm install && pnpm build && npm link
agent-brain serve
```

It prints an owner key. Sign in at [127.0.0.1:4747](http://127.0.0.1:4747), or work from another terminal:

```sh
agent-brain create "Emerging tech"
agent-brain feed notes/
agent-brain search "delivery dates"
```

Brain reads email and attachments, meeting transcripts, documents, PDFs and spreadsheets. It links attachments to their parent messages. Files without readable text can still be found by name.

## With and without a model

Search works without a model. Even with a model configured, a new brain starts with search alone. An owner can enable labels for people and companies or facts for dated claims with quotes. Use Settings or the commands `agent-brain labels on` and `agent-brain facts on` for the chosen brain.

```sh
AGENT_BRAIN_LLM=claude/haiku agent-brain serve
```

| `AGENT_BRAIN_LLM` | Uses |
| --- | --- |
| `claude/haiku`, `claude/sonnet` | The Claude Code login on this computer. For yourself |
| `anthropic/<model>` | `ANTHROPIC_API_KEY` |
| `openai/<model>` | `OPENAI_API_KEY`, and `OPENAI_BASE_URL` for Azure, Ollama and others |
| `command:<program>` | Any program that reads a prompt and prints JSON |

## Who may do what

| Role | Ask | Feed and correct | Decide, share, delete |
| --- | --- | --- | --- |
| Viewer | yes | | |
| Editor | yes | yes | |
| Owner | yes | yes | yes |

An agent never does more than ask, feed and correct, even for an owner.

::: warning Everybody with access can read all of it
Brain does not know who could see the original email. If people should see different things, make two brains.
:::

## Ask and feed from code

`KEY` is a pass, or a [key for agents](/integrate/agents#without-a-browser). `agent-brain connect` shows one for a brain on your own computer.

```sh
curl http://127.0.0.1:4747/v1/brains -H "Authorization: Bearer $KEY"

curl http://127.0.0.1:4747/v1/brains/$BRAIN/feed \
  -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d '{"key": "quote:Q-014", "kind": "document", "title": "Voltra quote",
       "at": "2026-12-08", "author": "Priya Nair", "text": "Valid until 15 January 2027."}'

curl http://127.0.0.1:4747/v1/brains/$BRAIN/search \
  -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d '{"query": "How long is the quote valid?"}'
```

The answer to a search has:

| Field | |
| --- | --- |
| `claims` | What it believes, each with its source. Empty without a model |
| `passages` | Matching parts of the originals |
| `entities` | People, companies and projects that are involved |
| `more` | The next best originals, in a line each |

**Give everything a stable `key`.** Feeding the same thing twice does nothing, so a program can start over after a failure.

### The other requests

All are below `/v1/brains/:brain`.

| Request | Who |
| --- | --- |
| `GET /overview`, `GET /open/:id`, `GET /related?from=&to=` | viewer |
| `GET /entities`, `/sources`, `/skills`, `/graph`, `/gaps`, `/export` | viewer |
| `POST /every` for an inventory or `POST /open` with up to four source IDs | viewer |
| `POST /files?name=` with a file as the body | editor |
| `POST /claims/:id/correct` with `{text}` or `{wrong: true}` | editor |
| `POST /tend` to organise now | editor |
| `DELETE /sources/:id` | whoever fed it, or an owner. Never an agent |
| `POST /review`, `PATCH /`, `DELETE /` | owner, never an agent |

## Research across records

In Brain v0.1.0, ask the agent to read the [research skill](https://github.com/levanify/agent-brain-sdk/blob/v0.1.0/plugin/skills/brain-research/SKILL.md). MCP clients can load `skill://brain-research/SKILL.md` as a resource or pass it as the `id` of `open`.

Try asking “Which deals missed their approved forecasts, what warning signs were visible before the vote, and which control should we change?” Start with the investment register so you know how many deals to account for. Compare each approval with its dated warnings, final receipts and amendments. Keep unresolved deals out of realized returns and say how many you excluded.

1. Search by topic. To check the whole population, use `search` with `all: true` and `metadataOnly: true`. Keep the same filters and snapshot when paging.
2. Check sender, recipients, date and thread. Follow the attachment ID if that is where the figures live.
3. Open up to four different originals from one brain in a call. Use real IDs returned by the search in place of these examples.

```json
{"ids":["s_0123456789abcdef","s_fedcba9876543210"]}
```

Only a `read` item counts as a complete read. Open a `deferred` item individually with `id`. Resolve partial, unread, unavailable or superseded records before relying on them. Cite each original separately.

The [SDK examples](https://github.com/levanify/agent-brain-sdk/blob/v0.1.0/docs/analysis.md#research-across-teams) show how to track evidence gaps and check changing responsibilities and permissions. The [benchmark report](https://github.com/levanify/agent-brain-sdk/blob/v0.1.0/evals/institution/RESEARCH.md) measures retrieval separately from the quality of the recommendation.

## Feed it on a schedule

Brain never asks for a mailbox password. Each person writes rules in plain words, and their own agent follows them:

```sh
agent-brain rule add "Vendor mail" --do "Emails and meetings about vendors. Leave out invoices."
```

Then ask the agent to "feed the brain", or schedule that where the agent runs.

## Settings

| Setting | |
| --- | --- |
| `AGENT_BRAIN_ORIGIN` | The address that people open |
| `AGENT_BRAIN_LLM` | The model that organises |
| `AGENT_BRAIN_DB` | A folder, or `postgres://…` with the `vector` extension |
| `AGENT_BRAIN_EMBED` | `openai/<model>` adds search by meaning |
| `AGENT_BRAIN_MONTHLY_TOKENS` | Stops organising after so many tokens in a month |
| `AGENT_BRAIN_CALLS_AT_ONCE` | 4 |
| `AGENT_BRAIN_CREDITS_PER_MILLION_TOKENS` | Takes credits when somebody presses "Organise now" |

And one kind of [sign-in](/reference/settings#who-comes-in).

For scans and photos, [connect Doc Parser](./doc-parser#with-brain) or [configure local OCR](https://github.com/levanify/agent-brain-sdk/blob/v0.1.0/docs/analysis.md).

## Limits

- Check unread files and partial extractions before claiming complete coverage.
- No connections of its own to Microsoft 365 or Google.
- Your app cannot make a brain for somebody. The person makes it once in the dashboard.
