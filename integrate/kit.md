# One address for agents

Agent Kit gives Claude, ChatGPT, Codex and your own apps one MCP address for all products. People connect each app once. They then have every product of their organization, also those that come later.

[Source](https://github.com/levanify/agent-kit) · [v%kit%](https://github.com/levanify/agent-kit/releases/tag/v%kit%) · Node 26 · port 4600

## Start it

You need [Access](./sign-in) and at least one product that is connected to it. Then:

```sh
# In agent-access-sdk. This writes the settings of Kit into a file.
pnpm agent-access connect kit --url https://kit.example.com --out kit.env
# Say who may use which product through Kit.
pnpm agent-access permit tables --to "Acme" --scopes read,write
```

Start Kit with that file, as its [installation guide](https://github.com/levanify/agent-kit/blob/main/docs/installation.md) says. The permit works at once. The page **Products** of an organization in Access does the same, also for a single group.

Kit has no list of products. To add one, connect it and permit it. Nothing in Kit changes and nothing restarts.

## Connect a chat app

| App | How |
| --- | --- |
| Claude | Add `https://kit.example.com/mcp` as a connector |
| ChatGPT | Add the same address as an app, where your workspace allows it |
| Claude Code | `claude mcp add --transport http agent-kit https://kit.example.com/mcp` |
| Codex | `codex mcp add agent-kit --url https://kit.example.com/mcp` |
| Another agent that speaks MCP | Give it the same address. It has to know how to sign in with OAuth |
| Your own chat | Set `KIT_MCP` of [Harness](/sdks/harness) to the address |

Claude and ChatGPT call from the cloud, so they need a public `https` address. Kit can also [write a plugin](https://github.com/levanify/agent-kit/blob/main/docs/installation.md#connect-the-chat-apps) for Claude and Codex.

The app sends you to Access. There you choose the organization and what the app may use:

- **All current and future work products** is ticked from the start. A product that is permitted later is then there without connecting again. You can choose single products instead.
- **Personal products**, such as Memory, are never part of that. You tick each one yourself.
- **Publishing** has to be ticked too. Without it an agent cannot put a site online.

Each app has its own connection. You see them under **Your agents** in Access and can remove each one. To change what an app may use, connect it again.

## Use it

Ask for something: "Find our launch plan and add the open points to the board." The names of tools begin with their product, such as `tables_edit_base`. `kit_home` finds recent work in all products.

An app that can show panels opens a file, board or video beside the chat, and you can edit it there. Every other app can still use the tools, and links to the product's own page.

::: warning Not tried yet
The panels are tested in Chrome. They have not been checked in the desktop apps of Claude, ChatGPT and Codex.
:::

A conversation stays in the app where it happened. The work stays in the products, so another app can go on with it.

## Take something back

| To end | Do this |
| --- | --- |
| One app of one person | Remove it under **Your agents** in Access |
| A product for an organization | `pnpm agent-access permit tables --to "Acme" --scopes none` |
| Everything of one person | Remove the person from the organization in Access |

The product keeps its data.

## See what agents did

**Agent actions** in Access shows the administrators of an organization who did what, with which app, in which product, and how it ended. It also has what agents did in a product without Kit. It keeps 90 days, and never what somebody wrote.

## When an answer is lost

A change can be done although nobody heard the answer. Kit then says that it is not confirmed, and does not send it again by itself. Look at the current state before you try once more.

## Link things across products

With `KIT_REFERENCE_KEYS`, an agent can keep a link to a deal on a task. Whoever opens it is checked again by the CRM. Without access they learn nothing, not even what it points at. [How](https://github.com/levanify/agent-kit/blob/main/docs/installation.md#links-between-products).
