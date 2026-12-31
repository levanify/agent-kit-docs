# Sites

Small websites that any of your agents can build and change, with an address, a database and versions, on a server you own.

[Source](https://github.com/levanify/agent-sites-sdk) · [v%sites%](https://github.com/levanify/agent-sites-sdk/releases/tag/v%sites%) · Node 26, Docker or Cloudflare · port 8787 · [everything it offers](/reference/sdks/sites)

**Use it when** you want a page or a shared list quickly: a trip plan, a sign-up form, a results table. If it needs server code, payments or email, build an app.

[Start it](https://github.com/levanify/agent-sites-sdk#try-it) · [Run your own server](https://github.com/levanify/agent-sites-sdk/blob/main/docs/self-hosting.md) · [What has been tested](https://github.com/levanify/agent-sites-sdk/blob/main/docs/status.md)

Ask an agent: "Use Agent Sites to make a packing list for our trip that my family can tick off on their phones."

## What a site is

A folder of files, with a `site.json` that says what the server provides:

| In `site.json` | |
| --- | --- |
| `collections` | Documents that the page reads and writes, with rules for who may do what |
| `sources` | Data that the server fetches from somewhere on a schedule. Its keys stay on the server |
| `hosts` | Other servers that the page may load from, once a person has said yes |

The rules name `anyone`, `signed-in`, `viewer`, `editor` or `author`. Never let `anyone` read email addresses or phone numbers.

## What only people can do

Decide who opens a site, approve other hosts, and enter secrets. A new site is private. An agent needs the permission to publish before it can put one online.

## Limits

- No code on the server, no emails, no uploads by visitors, no payments.
- Open pages look for changes every few seconds. That suits lists, not fast games.
- No domain of its own for a single site.
- Agents and code use MCP. There is no other API.
