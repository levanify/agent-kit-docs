# Harness

Run Claude, GPT, and Gemini in a single self-hosted conversation, each on its provider's official runtime. Your app gets one conversation model, one event stream, and one approval flow across all three.

[Source](https://github.com/levanify/agent-harness-sdk) · [v%harness%](https://github.com/levanify/agent-harness-sdk/releases/tag/v%harness%) · Node 26 · server on port 4700, example chat on 4710 · [Full reference](/reference/sdks/harness)

**Use Harness when** you want an agentic chat inside your app without building an agent loop from scratch or locking into a single model provider.

[Get started](https://github.com/levanify/agent-harness-sdk#start) · [Embed in your app](https://github.com/levanify/agent-harness-sdk#put-it-in-your-app) · [Shell and files](https://github.com/levanify/agent-harness-sdk#shell-and-files) · [Extend it](https://github.com/levanify/agent-harness-sdk/blob/main/docs/extending.md)

## Supported runtimes

| Model family | Runtime |
| --- | --- |
| Claude | Claude Agent SDK |
| GPT | Codex |
| Gemini | Antigravity |

When you switch models mid-conversation, Harness hands off the context the new runtime hasn't seen yet. Your documents, tables, and memory stay intact because all three connect to the same underlying products.

## Good to know

- Set `KIT_MCP` so every model can use all products the signed-in user approved in [Agent Kit](/integrate/kit).
- By default, models can call product tools and ask clarifying questions. Shell and file access require enabling the sandbox, which gives each conversation its own isolated container. Build its image with `pnpm build-sandbox`, and again when you update from 0.5.
- Users can save encrypted personal API keys, or you can supply shared organization keys and meter usage with credits.

## Limitations

- One copy of the server, also with a [Postgres server](/integrate/data). Stop the old one before you start a new version.
- An agent that may `write` can also answer approvals, and can turn them off for a conversation with `approval: "auto"`.
- Runs on macOS and Linux (Windows isn't supported).
- Conversations are private to one user and can't be shared.
- Review [what is tested and what is not](https://github.com/levanify/agent-harness-sdk#what-is-tested-and-what-is-not) and provider licensing terms [before offering Harness to external users](https://github.com/levanify/agent-harness-sdk#before-you-offer-this-to-others).
