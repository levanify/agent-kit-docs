# Single sign-in

Agent Access provides one sign-in across every product and your own app. Register each product in Access to get its three environment variables.

::: tip Let your agent handle setup
[One prompt](/start/set-up) walks through everything on this page and connects your app automatically. Read on if you want to understand how it works or set it up by hand.
:::

## Start Access

```sh
git clone https://github.com/levanify/agent-access-sdk.git
cd agent-access-sdk
pnpm install
pnpm dev
```

Open [localhost:8788](http://localhost:8788), click **I run this server**, paste the owner key printed in your terminal, and enter your name and email address. You're now the operator.

## Connect a product

In a second terminal, from the same `agent-access-sdk` folder:

```sh
pnpm agent-access connect tables --server http://localhost:8788 --out ../agent-tables-sdk/tables.env
```

The command prompts for your owner key and uses each product's default local URL. On a server, pass `--url https://tables.example.com`. If you omit the product name, it asks which product you're connecting.

The generated `.env` file contains three settings. **The secret is shown only once.** If you lose it, run `pnpm agent-access new-secret tables` to generate a new one and invalidate the old one.

| Command | What it does |
| --- | --- |
| `pnpm agent-access list` | Lists connected products |
| `pnpm agent-access update tables` | Updates a product's URL or agent scopes |
| `pnpm agent-access disconnect tables` | Disconnects the product so nobody can sign in to it |

For automated scripts, pass the owner key via `AGENT_ACCESS_OWNER_KEY`.

## Configure the product

```sh
AGENT_ACCESS_URL=http://localhost:8788
AGENT_ACCESS_ID=project_…
AGENT_ACCESS_SECRET=secret_…
```

Start the product with these environment variables and open it in your browser. It redirects you to Access and brings you back signed in.

::: warning Two common pitfalls
- **`localhost` and `127.0.0.1` are different origins** to a browser. Stick to one consistently across all products.
- **Configure only one sign-in method.** A product won't start if both `AGENT_ACCESS_…` and `OWNER_KEY` are set.
:::

When hosting on a server, also set each product's [public origin](/reference/settings#each-product).

## Invite your team

1. Create an organization in Access.
2. Invite team members by email. If you haven't configured an email server, Access gives you an invite link to share directly.
3. Anyone who accepts can sign in to any connected product with that account.

In most products, belonging to the same organization doesn't automatically expose anyone's work—people share individual bases, files, boards, sites, or brains with the **Share** button. Kanban and CRM work the other way around: everyone in the organization collaborates by default, and private items are marked explicitly.

## Verify your setup

- Open two products. After signing in to the first, clicking **Sign in** on the second should let you straight in without asking for a password.
- Share an item with a second user and open it as them.
- Remove that user in Access. Within about a minute, they should lose access everywhere.

Next: [one address for agents](./kit).
