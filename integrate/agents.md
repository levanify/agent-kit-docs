# Connect a single product

Most people connect their chat app once to [Agent Kit](./kit) to get every product behind one URL. You can also connect directly to an individual product—handy when you're trying one out locally.

## Claude Code and Codex

```sh
claude mcp add --transport http agent-tables http://localhost:4500/mcp
```

```sh
codex mcp add agent-tables --url http://localhost:4500/mcp
```

In Claude Code, run `/mcp`, select `agent-tables`, and complete sign-in. If you're running Access, you'll pick an organization and choose what the agent is allowed to do. Then try a prompt like: *"Make a base for our job applicants, with a kanban by stage."*

Every product serves its MCP endpoint at `/mcp` (see [Settings and ports](/reference/settings#each-product) for port numbers). When connected directly without Kit, tool names have no product prefix—except in CRM.

## Connecting Memory with automatic hooks

Memory includes its own setup command that also installs hooks so every conversation turn is captured automatically, without the agent having to remember to save it:

```sh
agent-memory connect claude-code
agent-memory connect codex
agent-memory connect claude-code --dry-run   # preview changes without writing
```

## Headless scripts and servers

A background script or server can't complete an interactive browser sign-in. Authenticate with an API key instead:

- **With Access:** open **Your agents** and click **Create a key**. Choose a single product, an organization, and the allowed scopes. Keys are per product—Kit itself doesn't issue keys.
- **With an owner key:** open the product's agents or connections page to copy its built-in agent key.

```sh
claude mcp add --transport http agent-tables http://localhost:4500/mcp \
  --header "Authorization: Bearer $AGENT_KEY"
```

Keep keys out of source control and chat transcripts.
