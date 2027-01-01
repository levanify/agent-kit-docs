# Troubleshooting

## Starting the demo

| Symptom | Fix |
| --- | --- |
| `pnpm setup` edits your shell config and builds nothing | Run `pnpm run setup` in full—`pnpm setup` is a built-in pnpm command |
| `Something else already answers at …` | The demo is already running, or another app is using the port. Stop it or pick a different port range: `DEMO_PORT=5300 pnpm start`. If you used the setup program, change the port in `agent-kit.json` and run it again with `--background` |
| Office isn't running | Make sure Docker is running, then check `data/logs/office.log` |
| Doc Parser isn't ready | The first startup downloads several gigabytes and loads ML models. Track progress with `docker ps` |
| The final tour step asks for a model | Add an API key in `.env`, or save one under **Your kit** |

Each product writes its logs to a separate file in `data/logs`.

## Signing in

| Symptom | Cause and fix |
| --- | --- |
| You sign in, then get prompted to sign in again | The URL in your browser doesn't match the product's origin setting. `localhost` and `127.0.0.1` count as different origins |
| Access says the callback URL isn't recognized | The callback URL must end in `/access/callback` and exactly match what's registered in Access. Check with `pnpm agent-access list` and fix with `pnpm agent-access update` |
| Product fails to start with a multiple sign-in error | Configure only one of `AGENT_ACCESS_…`, `HOST_APP_…`, or `OWNER_KEY` |
| Existing files disappear after changing sign-in methods | Switching sign-in methods assigns new user IDs. Switch back to access earlier items |
| Sign-out is rejected | Your page sends `Referrer-Policy: no-referrer`. Switch it to `same-origin` |
| A product in Docker can't reach Access | Inside a container, `localhost` refers to the container itself. Use a hostname or IP reachable by both containers |

## Starting on a server

| Symptom | Cause and fix |
| --- | --- |
| `The database in … is in use by another process` | Only one process can use a built-in database. Stop the product first, or use a [Postgres server](./data) |
| `The database is at version …, and this … knows …` | You started an older version on data that a newer one has changed. Start the newer one again, or [go back with your copy](./data#go-back) |
| Kanban, CRM, Brain, or Memory can't set up its database | The login needs `CREATEROLE`, and Brain and Memory also need pgvector. See [Use a Postgres server](./data#use-a-postgres-server) |
| Nobody can reach Whiteboard or Harness from another computer after an update | An empty `HOST` now means only this computer. Set `HOST=0.0.0.0` |
| A product is empty after you set `DATABASE_URL` | The new database starts empty. [Fill it from the old SQLite file](./data#from-sqlite) with `SQLITE_FILE`, into an empty database |

## Agents

| Symptom | Cause and fix |
| --- | --- |
| A product doesn't show up in chat | Check that the product has a permit in Access (**Products**) and that the user approved it (**Your agents**). If the chat app cached an older tool list, start a new conversation |
| Memory is missing | Memory is a personal product—reconnect your chat app and check Memory explicitly |
| Agent can't publish a site | Both the organization permit and the user's app connection must include `publish` |
| Everything looks empty to the agent | The connection was approved for a different organization, or for **Only me** |
| A write returns `503` with the code `stopped` | The server stopped before it was done, and the change may have been saved. Look, or send it again [with the same key](/reference/api#when-a-server-stops) |
| A write returns "not confirmed" | The network response was lost in transit. Check the current state before retrying |
| `403 An agent cannot make a brain` | Only humans can create a Brain. Create it in Brain's web UI, then share it |
| `people.passes.get` returns `null` | The user hasn't authorized your app for that product yet. Redirect them to `people.passes.page(…)` |
| Models in Harness can't see your products | Set `KIT_MCP` and add Kit's host to `HARNESS_TRUSTED_HOSTS` |
| `404` for an item you know exists | The item isn't shared with the signed-in user. Products return `404` intentionally to avoid leaking existence |

Check **Agent actions** in Access to verify whether a call reached a product and how it ended.

## Common surprises

**Memory says "Nothing remembered yet" even though your agent saved facts.** Everyone has a personal memory plus one per organization, and the UI opens on **Only me** by default. Switch organizations in the top-right corner.

**Tables displays `119` when you entered `118.50`.** The exact value is stored, just rounded for display. Set `decimals: 2` or `format: "money"` on the field.

**An Office column looks way too narrow.** `setSize` measures width in points, not characters like Excel. `"size": "fit"` auto-fits typed values, but for newly written formulas in the same request, pass an explicit point width like `80`.

**A write fails because something changed.** Someone else modified the same item after you read it. Read the latest state and retry with the updated `revision`.

**A framed product stays blank.** Check [the iframe requirements](./embed#a-frame).

## Still stuck?

Check [Known issues](/project/issues-and-ideas), or open an issue in the relevant SDK repository with the relevant lines from its log.
