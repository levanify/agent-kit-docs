# Harness

Claude, GPT and Gemini in one conversation on your server, each in its own lab's program. Your app sees one conversation, one stream of events and one way to ask for approval.

[Source](https://github.com/levanify/agent-harness-sdk) · [v%harness%](https://github.com/levanify/agent-harness-sdk/releases/tag/v%harness%) · Node 26 · server on port 4700, example chat on 4710 · [everything it offers](/reference/sdks/harness)

**Use it when** you want a chat or an agent in your app, and do not want to write the agent loop or bind yourself to one lab.

[Start it](https://github.com/levanify/agent-harness-sdk#start) · [Put it in your app](https://github.com/levanify/agent-harness-sdk#put-it-in-your-app) · [Shell and files](https://github.com/levanify/agent-harness-sdk#shell-and-files) · [Extend it](https://github.com/levanify/agent-harness-sdk/blob/main/docs/extending.md)

## What runs where

| You choose | It runs in |
| --- | --- |
| A Claude model | Claude Agent SDK |
| A GPT model | Codex |
| A Gemini model | Antigravity |

When you switch, the next program is told what it has not seen yet. Your documents, tables and memory stay the same, because all three use the same products.

## Good to know

- With `KIT_MCP`, the models use every product that the person allowed in [Agent Kit](/integrate/kit).
- At first a model can use the products and ask questions. A shell and files need the sandbox, where each conversation has a container of its own.
- People can save their own model keys. They are encrypted. You can also give shared keys, and take credits for them.

## Limits

- One server. More than one has not been tried.
- macOS and Linux. Not Windows.
- A conversation belongs to one person and cannot be shared.
- Read [what is tested and what is not](https://github.com/levanify/agent-harness-sdk#what-is-tested-and-what-is-not), and what the labs allow [before you offer it to others](https://github.com/levanify/agent-harness-sdk#before-you-offer-this-to-others).
