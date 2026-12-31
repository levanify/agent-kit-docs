# Glossary

| Term | Definition |
| --- | --- |
| **Agent** | An AI-powered program acting on a person's behalf, such as Claude Code, ChatGPT, or your app's embedded chat |
| **Connection** | An authorization granting one app access to a product (or Agent Kit) for one user; revocable anytime |
| **Handle** | The prefix Kit adds to a product's tool names, such as `tables` in `tables_edit_base` |
| **Harness** | The orchestration layer around an LLM that executes tool calls, prompts for approval, and manages conversation state |
| **HTTP API** | REST-style endpoints under `/v1` designed for your own backend code |
| **Kit** | Short for Agent Kit—the single MCP gateway that exposes all connected products behind one URL |
| **Key for agents** | A long-lived bearer token (`aak_…` or `me_…`) for headless scripts and servers that can't complete browser sign-in |
| **MCP** | Model Context Protocol—the open standard agents use to discover and call tools |
| **Operator** | The administrator who runs Access and registers products with it |
| **Organization** | A company or team workspace in Access; items created in products belong to an organization |
| **Origin** | The scheme, host, and optional port of a URL—for example, `https://tables.example.com` (with no path) |
| **Owner key** | A server secret used to sign in as the admin of a standalone product or a fresh Access instance |
| **Panel** | An interactive product view rendered right beside a chat conversation, such as an editable board or spreadsheet |
| **Pass** | A short-lived token that lets your app or Kit call a product on a user's behalf. An app's pass lasts 10 minutes, Kit's lasts one |
| **Permit** | An admin rule in Access granting an organization or group access to a product through Kit with specific scopes |
| **Principal** | An identifier representing who can access an item: an individual user, a group, an organization, or everyone |
| **Product** | A self-hosted app with both a web UI for people and an MCP endpoint for agents—like Tables, Office, or your own service |
| **Project** | Access's term for a registered product or client app |
| **Revision** | A version number that increments with every edit, used to prevent conflicting overwrites |
| **Scope** | A permission level granted to an agent: `read`, `write`, or `publish` |
| **Tool** | A single capability an agent can invoke on a product, such as `create_base` |
