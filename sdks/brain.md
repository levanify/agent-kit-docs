# Brain

A place for what your team knows. People feed it emails, meetings and documents, and any agent can ask it. It answers with sources.

[Source](https://github.com/levanify/agent-brain-sdk) · [v%brain%](https://github.com/levanify/agent-brain-sdk/releases/tag/v%brain%) · Node 26 · port 4747 · [everything it offers](/reference/sdks/brain)

**Use it when** answers are spread over many documents and mailboxes. For what one person's agents learned about them, use [Memory](./memory).

[Start it](https://github.com/levanify/agent-brain-sdk#try-it) · [In your own app](https://github.com/levanify/agent-brain-sdk/blob/main/docs/integrate.md) · [Feed it on a schedule](https://github.com/levanify/agent-brain-sdk#feed-it-on-a-schedule) · [Research and scans](https://github.com/levanify/agent-brain-sdk/blob/main/docs/analysis.md) · [Host it for a team](https://github.com/levanify/agent-brain-sdk#host-it-for-a-team)

## With and without a model

Search works without a model. With one, an owner can also turn on **labels** for people, companies and topics, and **facts**: dated sentences, each with its source. Each brain has its own switches.

## Who may do what

| | Ask | Feed and correct | Share, decide, delete |
| --- | --- | --- | --- |
| Viewer | yes | | |
| Editor | yes | yes | |
| Owner | yes | yes | yes |

An agent only asks, feeds and corrects, even for an owner.

::: warning Everybody with access can read all of it
Brain does not know who could see the original email. If people should see different things, make two brains.
:::

## Good to know

- Give everything that you feed a stable `key`. Feeding the same thing twice then does nothing.
- A search gives the best parts of the originals. An agent opens up to four of them at once to check before it answers.
- For photos and scans, connect [Doc Parser](./doc-parser).

## Limits

- No connections of its own to Microsoft 365 or Google. People's agents feed it.
- Your app cannot make a brain for somebody. The person makes it once.
