# One sign-in for all

Agent Access signs people in to every product and to your app. Each of them has to be known there, and gets three settings.

::: tip Let your agent do it
[One prompt](/start/set-up) does all of this page for you, and connects your app too. Read on to know what happens, or to do it yourself.
:::

## Start Access

```sh
git clone https://github.com/levanify/agent-access-sdk.git
cd agent-access-sdk
pnpm install
pnpm dev
```

Open [localhost:8788](http://localhost:8788). Choose **I run this server**, paste the owner key that the terminal shows, and give your name and email address. You are now the operator.

## Connect a product

In a second terminal, in the same folder:

```sh
pnpm agent-access connect tables --server http://localhost:8788 --out ../agent-tables-sdk/tables.env
```

It asks for the owner key. It knows the usual address of each product. On a server, add `--url https://tables.example.com`. Without a name it asks which product it is.

The file gets the three settings. **The secret is shown only once.** If it is lost, `pnpm agent-access new-secret tables` makes another, and the old one stops working.

| | |
| --- | --- |
| `pnpm agent-access list` | What is connected |
| `pnpm agent-access update tables` | Change an address, or what agents may do |
| `pnpm agent-access disconnect tables` | Nobody can sign in there any more |

For scripts, put the owner key in `AGENT_ACCESS_OWNER_KEY`.

## Give the product its settings

```sh
AGENT_ACCESS_URL=http://localhost:8788
AGENT_ACCESS_ID=project_…
AGENT_ACCESS_SECRET=secret_…
```

Start the product with these in its environment, and open it. You go to Access and come back signed in.

::: warning Two things that go wrong here
- **`localhost` and `127.0.0.1` are different addresses** to a browser. Use one of them everywhere.
- **Set only one kind of sign-in.** A product with both `AGENT_ACCESS_…` and `OWNER_KEY` does not start.
:::

On a server a product also has to be told [its own address](/reference/settings#each-product).

## Bring people in

1. In Access, make an organization.
2. Invite people by email address. Without a mail server, Access shows a link that you pass on.
3. They sign in to any product with that account.

In most products, being in the same organization does not open anything by itself. People share a base, file, board, site or brain from its own **Share** button. Kanban and CRM work the other way: everybody in the organization is in, and private things are marked.

## Test it

- Open two products. The second one must let you in when you press **Sign in**, without a password.
- Share something with a second person, and open it as them.
- Remove that person in Access. Within about a minute they must be out everywhere.

Next: [one address for agents](./kit).
