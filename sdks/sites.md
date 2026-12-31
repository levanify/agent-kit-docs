# Sites

Lightweight websites that any of your agents can create and update—complete with a URL, built-in storage, and version history, running on your own server.

[Source](https://github.com/levanify/agent-sites-sdk) · [v%sites%](https://github.com/levanify/agent-sites-sdk/releases/tag/v%sites%) · Node 26, Docker, or Cloudflare · port 8787 · [Full reference](/reference/sdks/sites)

**Use Sites when** you want a quick page or shared tool—a trip itinerary, a sign-up form, or a status tracker. If you need custom server logic, payments, or email, build a full app instead.

[Get started](https://github.com/levanify/agent-sites-sdk#try-it) · [Self-hosting](https://github.com/levanify/agent-sites-sdk/blob/main/docs/self-hosting.md) · [What has been tested](https://github.com/levanify/agent-sites-sdk/blob/main/docs/status.md)

Try asking an agent: *"Use Agent Sites to make a packing list for our trip that my family can tick off on their phones."*

## Anatomy of a site

Each site is a folder of static files plus a `site.json` manifest that declares what the platform provides:

| Field in `site.json` | Purpose |
| --- | --- |
| `collections` | Document stores the page can read and write, with per-role access rules |
| `sources` | External data fetched by the server on a schedule (API keys stay server-side) |
| `hosts` | External domains the page is allowed to load from, once approved by a person |

Access rules can target `anyone`, `signed-in`, `viewer`, `editor`, or `author`. Never grant `anyone` read access to email addresses, phone numbers, or other sensitive fields.

## Human-only controls

Only people can change site visibility, approve external hosts, or enter secrets. Every new site starts private, and an agent needs explicit `publish` permission before it can put a site online.

## Limitations

- No custom server-side code, outbound email, visitor file uploads, or payments.
- Open pages poll for updates every few seconds—great for collaborative lists, not real-time games.
- No custom domains for individual sites.
- Several copies of the server need Postgres, and files in S3 or Azure. Sites starts with SQLite and [doesn't move to Postgres by itself](/integrate/data#from-sqlite).
- MCP interface only (no separate HTTP API).
