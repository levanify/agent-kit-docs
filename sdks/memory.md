# Memory

One memory for each person, shared by every agent they use. Tell Claude Code something, and Codex knows it.

[Source](https://github.com/levanify/agent-memory-sdk) · [v%memory%](https://github.com/levanify/agent-memory-sdk/releases/tag/v%memory%) · Node 26 · port 7490 · [everything it offers](/reference/sdks/memory)

**Use it when** an agent should know its user from one session, or one tool, to the next. For what a team knows, use [Brain](./brain).

[Start it](https://github.com/levanify/agent-memory-sdk#start) · [In your own agent](https://github.com/levanify/agent-memory-sdk/blob/main/docs/integrate.md) · [HTTP API](https://github.com/levanify/agent-memory-sdk/blob/main/docs/http-api.md) · [Run it on a server](https://github.com/levanify/agent-memory-sdk/blob/main/docs/self-hosting.md)

## What it keeps

| | |
| --- | --- |
| **Turns** | Every finished exchange, word for word, with where it came from. No model runs |
| **Facts** | Single dated sentences, such as "Mia wants totals in euros". Agents save them, or a small model finds them in the turns |
| **Brief** | About 700 tokens that an agent gets when a session starts |

What you typed counts more than what an agent wrote, and that counts more than what came from a web page. A weaker source cannot replace a stronger one. You decide.

::: tip One person can have several memories
One of their own, and one for each organization. An agent reaches only the one it was allowed for. The page opens on **Only me**: choose the organization at the top right to see the other.
:::

## In Agent Kit

Memory is personal. "All current and future work products" does not include it, so each person ticks it themselves.

## Limits

- A memory is never shared with somebody else.
- Search by meaning knows English at first. Search by words works in any language.
- Chat apps do not let anybody record their conversations. There, the model decides what to save.
- See [what is proven and what is not](https://github.com/levanify/agent-memory-sdk#what-is-proven-and-what-is-not).
