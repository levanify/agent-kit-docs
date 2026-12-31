# How it fits together

Most AI assistants keep their own files and memory, so work you start in one is locked out of the others. Agent Kit flips that around: your work lives in self-hosted products you control, and any assistant can pick up where another left off.

::: tip One site, three agents
Mia asks Claude to build a page about a new fund. The next day she opens Codex and says, "Add the key dates." Later, a colleague asks a third agent when the fund closes, and it reads the exact same page. Nobody exported or copied anything—the page lives on their own server.
:::

## The building blocks

Each product runs as its own server with a web UI for people, an endpoint for agents, and its own storage. **Access** handles identity, product registration, and permissions. **Agent Kit** exposes every connected product behind a single MCP address.

<FitMap label="Claude, ChatGPT, Codex, and your own app call Agent Kit. Kit routes calls to the products. Both Kit and the products check Access for identity and permissions. People open product web UIs directly in their browser." />

Kit also checks Access on every call (omitted from the diagram for clarity).

## Five core principles

**Sign in once.** Once you're signed in to Access, you never enter a password again for any product. The first time you open a product, it shows a **Sign in** button—one click lets you straight in (or [link through `/access/signin`](./embed#a-link) to skip even that click).

**Private until shared.** Everything you create starts out private. Most products use the same **Share** dialog—share with a colleague, a group, your whole organization, or an external guest. Kanban and CRM work the opposite way: the whole organization collaborates by default.

**Agents act as you, never above you.** An agent can only open what you can open. When you connect an assistant, you choose which organization it works in and whether it can read, write, or publish.

**Admins control which products agents can use.** An administrator grants permits per organization or group, choosing which scopes (`read`, `write`, or `publish`) agents may use through Kit. Revoking a permit takes effect immediately.

**Products enforce the final check.** For every call, Kit fetches a one-minute pass from Access scoped to that single product. The product verifies the pass with Access and enforces its own item-level permissions.

## Lifecycle of a single call

1. Codex calls `tables_edit_base` on Agent Kit.
2. Kit asks Access whether this connection is allowed to use Tables right now. Access replies with a short-lived pass for Tables.
3. Kit forwards `edit_base` to Tables with that pass.
4. Tables verifies the pass with Access and checks that the user has permission to edit that base.
5. Tables saves the edit and logs the `edit_base` action to Access—without sending any of the content.

If the user removed the connection or an admin revoked the permit, the call stops at step 2.

## Two ways to reach every product

| Interface | Path | Used by |
| --- | --- | --- |
| MCP | `/mcp` | Agent Kit, or agents connected directly to one product |
| HTTP | `/v1` (`/api` in Kanban) | Your own code (except Sites, which is MCP-only) |

See the [full SDK reference](/reference/sdks/) for every endpoint and tool.

## Integration steps

1. [Single sign-in](./sign-in): start Access and connect your products.
2. [One address for agents](./kit): start Agent Kit and connect Claude, ChatGPT, or Codex once.
3. [Call products from your app](./your-app): create, read, and update items on behalf of the signed-in user.
4. [Add a chat](./chat): embed a multi-model chat powered by Harness.
5. [Embed products in your app](./embed): link, iframe, or render React components directly.

You can stop at any step—or [build your own product](./your-product) to plug into the same system.
