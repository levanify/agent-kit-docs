# Known issues

Rough edges you might hit when running multiple SDKs together, along with current workarounds. For issues specific to one SDK, check the end of its README and its GitHub Issues.

## Installation

| Scope | Issue | Workaround |
| --- | --- | --- |
| **All** | Packages aren't published to npm yet | Install tarballs from GitHub Releases or from a local checkout. Don't install `create-agent-kit` from npm—that package belongs to someone else |
| **Clients of Access and Doc Parser** | They need `effect` in exactly one version, which is a problem if your app uses another one | `pnpm add --save-exact effect@4.2.3` |
| **Office** | Requires Bun and a Postgres server, while other products only need Node | The demo, the setup program, and Office's own container bring both |
| **Doc Parser** | Downloads several gigabytes and needs ~8 GB RAM; strict corporate proxies can cause the download to hang silently | Set `HF_HUB_DISABLE_XET=1`, or point at a Doc Parser running elsewhere |

## Data

| Scope | Issue | Workaround |
| --- | --- | --- |
| **Tables, Whiteboard, Harness** | Only one copy of the server can run, also with a Postgres server | Give it a larger computer |
| **All products with a built-in database** | No command moves it to a Postgres server later | [Choose before people start to work](/integrate/data) |
| **All products with a built-in database** | Its folder only grows: the space of deleted records and files isn't used again | Use a Postgres server, or keep large files [in a bucket](/integrate/data#files) |
| **Access, Sites** | They don't move from SQLite to Postgres by themselves | [What you can do](/integrate/data#from-sqlite) |
| **All products with a built-in database** | On a Mac or on Windows, two containers that share a folder of the computer can destroy the database | Use a Docker volume, and [one container](/integrate/data#the-built-in-database) |

## Sign-in and connections

| Scope | Issue | Workaround |
| --- | --- | --- |
| **All products** | Even when already signed in to Access, users still click **Sign in** once per product | [Link through `/access/signin`](/integrate/embed#a-link) |
| **All products** | Products block iframe embedding and don't expose an allowlist setting yet | Put a [lightweight proxy](/integrate/embed#a-frame) in front |
| **Access** | Signing out redirects to `/`; if `/` requires authentication, the user is immediately signed back in | Keep `/` publicly viewable |
| **Access** | `@agent-access/client` uses Web `Request`/`Response`, not Node `http` or Express | Use the [small adapter](https://github.com/levanify/agent-kit-docs/blob/main/examples/app/server.js) |
| **Harness** | Local products are silently ignored unless explicitly allowed | Add them to `HARNESS_TRUSTED_HOSTS` |

## Building integrations

| Scope | Issue | Workaround |
| --- | --- | --- |
| **Brain** | Apps and agents can't create or share a brain for a user | Have the user create it once in Brain's UI |
| **Sites** | Exposes MCP only, with no separate HTTP API | [Call it via MCP tools](/integrate/your-app#four-real-calls) |
| **All products** | Field names vary across products (`id`, `base`, `board`, or `slug` for identifiers; `url` or `address` for links) | Check [HTTP and MCP basics](/reference/api) |
| **Tables, Whiteboard** | Embedded React editors require the same origin as their backend server | Embed via [an iframe proxy](/integrate/embed#a-frame) |

## Day-to-day use

| Scope | Issue | Workaround |
| --- | --- | --- |
| **Agent Kit** | Interactive panels have been tested in Chrome, not yet in the Claude, ChatGPT, or Codex desktop apps | All tools still work in every app, with direct links to the product UI |
| **Memory** | Opens on **Only me** by default without indicating that an organization memory has entries | Switch organizations in the top-right corner |
| **Tables** | Number fields hide decimals by default (`118.50` displays as `119`) | Set `decimals: 2` or `format: "money"` |
| **Office** | Using `"size": "fit"` on columns with new formulas in the same request makes columns too narrow | Pass an explicit point width, such as `80` |

Spot something else? Open an issue in the relevant SDK repository, or [in the docs repo](https://github.com/levanify/agent-kit-docs/issues) if it spans multiple products.
