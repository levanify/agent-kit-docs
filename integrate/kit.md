# One address for agents

Agent Kit gives Claude, ChatGPT, Codex, and your own apps a single MCP address for all your products. Connect each assistant once, and it automatically gains access to every product permitted for your organization—including products you add later.

[Source](https://github.com/levanify/agent-kit) · [v%kit%](https://github.com/levanify/agent-kit/releases/tag/v%kit%) · Node 26 · port 4600

## Start Kit {#start-it}

Make sure [Access](./sign-in) and at least one connected product are running, then run:

```sh
# In agent-access-sdk: register Kit and save its settings to kit.env
pnpm agent-access connect kit --url https://kit.example.com --out kit.env
# Grant an organization permission to use a product through Kit
pnpm agent-access permit tables --to "Acme" --scopes read,write
```

Start Kit with `kit.env` following the [installation guide](https://github.com/levanify/agent-kit/blob/main/docs/installation.md). Permits take effect immediately. You can also manage permits—including per-group permits—from the **Products** page of an organization in Access.

### Permit a product for everybody {#everybody}

If people make their own organizations, you don't have to permit a product for each of them:

```sh
pnpm agent-access standard tables --scopes read,write             # every organization made from now on
pnpm agent-access standard tables --scopes read,write --existing  # also those that are there already
pnpm agent-access standard tables --scopes none                   # stop for new ones
```

You can still change or end the permit of one organization. `--existing` also gives the product back to organizations where you had ended it.

### Add another product

Kit doesn't keep its own product registry. To add another product, connect it in Access and grant a permit—Kit picks it up right away with no config changes or restarts.

## Connect a chat app

| App | Setup |
| --- | --- |
| Claude | Add `https://kit.example.com/mcp` as a custom connector |
| ChatGPT | Add the same URL as an app (where your workspace allows custom apps) |
| Claude Code | `claude mcp add --transport http agent-kit https://kit.example.com/mcp` |
| Codex | `codex mcp add agent-kit --url https://kit.example.com/mcp` |
| Any other MCP agent | Point it at the same URL (the client must support OAuth sign-in) |
| Your own chat | Set `KIT_MCP` in [Harness](/sdks/harness) to this URL |

Cloud apps like Claude and ChatGPT require a public `https` URL. Kit can also [generate a plugin](https://github.com/levanify/agent-kit/blob/main/docs/installation.md#connect-the-chat-apps) for Claude and Codex.

When you connect an app, it redirects you to Access to choose an organization and approve what the app can use:

- **All current and future work products** is checked by default, so any work product permitted later appears without reconnecting. You can select individual products instead.
- **Personal products** like Memory are never included automatically—check each one explicitly if you want to enable it.
- **Publishing** must also be checked explicitly. Without it, agents can't publish a site live.

Each app gets its own connection. You can inspect or revoke any connection under **Your agents** in Access. To change what an app is allowed to use, reconnect it.

## Use it

Just ask naturally: *"Find our launch plan and add the open items to the board."* Tool names are prefixed with their product handle, such as `tables_edit_base`. Call `kit_home` to find recent work across all products.

Chat apps that support interactive panels can display a file, board, or video right beside the conversation so you can edit it inline. Apps without panel support still use every tool and provide direct links to each product's web UI.

::: warning Desktop apps not tested yet
Interactive panels have been tested in Chrome, not yet in the desktop apps for Claude, ChatGPT, or Codex.
:::

Your chat history stays in whichever app you used, while the actual work lives in your products—so any other assistant can pick up right where you left off.

## Revoking access

| To revoke | Action |
| --- | --- |
| One app for one user | Remove it under **Your agents** in Access |
| A product for an organization | `pnpm agent-access permit tables --to "Acme" --scopes none` |
| Everything for one user | Remove the user from the organization in Access |

Revoking access never deletes data in any product.

## Audit log

Under **Agent actions** in Access, organization administrators can see who ran what, through which app, in which product, and whether it succeeded—including calls made directly to a product without Kit. Logs are retained for 90 days and never record document contents or message bodies.

## Handling lost responses

A write can succeed even if the network response gets lost in transit. When that happens, Kit reports the change as unconfirmed and won't retry automatically. Check the current state before trying again.

## Link things across products

Set `KIT_REFERENCE_KEYS` to let agents link items across products—for example, attaching a CRM deal to a Kanban task. Whenever someone opens the link, CRM re-checks their permissions; anyone without access sees nothing, not even what the link points to. See the [installation guide](https://github.com/levanify/agent-kit/blob/main/docs/installation.md#links-between-products) for setup.
