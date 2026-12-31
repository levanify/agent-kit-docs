# One product alone

Most people connect their chat app once, to [Agent Kit](./kit). You can also connect it to a single product, for example to try one on your own computer.

## Claude Code and Codex

```sh
claude mcp add --transport http agent-tables http://localhost:4500/mcp
```

```sh
codex mcp add agent-tables --url http://localhost:4500/mcp
```

In Claude Code, type `/mcp`, choose `agent-tables` and sign in. With Access, a page asks what the agent may do and for which organization. Then ask for something: "Make a base for our job applicants, with a kanban by stage."

Every product has its address for agents at `/mcp`. The [ports are here](/reference/settings#each-product). Without Kit the names of tools have no product in front, except in CRM.

## Memory does more with its own command

It also adds hooks, so that every turn is saved without the agent having to think of it:

```sh
agent-memory connect claude-code
agent-memory connect codex
agent-memory connect claude-code --dry-run   # shows what it would change
```

## Without a browser

A script or a server cannot open a sign-in page. Give it a key:

- **With Access:** open **Your agents**, then **Create a key**. Choose one product, an organization, and what it may do. There are no keys for Kit.
- **With an owner key:** each product shows its own key for agents, on the page about agents or connections.

```sh
claude mcp add --transport http agent-tables http://localhost:4500/mcp \
  --header "Authorization: Bearer $AGENT_KEY"
```

Keep keys out of code and chats.
