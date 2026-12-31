# Build your own product

Any server that exposes MCP tools can plug into Agent Kit. It automatically gets the same single sign-in, admin permits, and audit logging as Tables or CRM—with zero changes to Kit itself.

## Start from the template

[agent-kit-new-template](https://github.com/levanify/agent-kit-new-template) is a minimal working product complete with sign-in, MCP tools, an interactive panel, tests, and the automated checks agents need to work on it independently. Clone it or click **Use this template** on GitHub, then scaffold your product:

```sh
pnpm install
pnpm new invoices --title "Invoices" --port 4630
```

Then hand it off to your coding agent:

```txt
This is a new product for Agent Kit. It keeps our invoices.
Read AGENTS.md and docs/new-product.md first.
Ask me what an invoice needs to have.
```

Prefer to build it by hand? Follow [From this repository to a product](https://github.com/levanify/agent-kit-new-template/blob/main/docs/new-product.md).

## Connect it to Access and Kit

From your `agent-access-sdk` folder, register the product's URL and grant a permit:

```sh
pnpm agent-access connect --name Invoices --url https://invoices.example.com \
  --handle invoices --scopes read,write --out invoices.env
pnpm agent-access permit invoices --to "Acme" --scopes read,write
```

Start your product with `invoices.env`. The **handle** prefixes its tool names in Kit—for example, `create_invoice` becomes `invoices_create_invoice`. Anyone who approved "all current and future work products" gets access immediately.

## Adapting an existing service

To bring an existing service into Agent Kit:

1. Authenticate people and agents through Access using [`@agent-access/client`](https://github.com/levanify/agent-access-sdk/blob/main/docs/connect.md).
2. Declare the scope each tool requires (such as read-only vs. write) using the types in [`@agent-kit/product`](https://github.com/levanify/agent-kit/blob/main/docs/product-contract.md#connect-a-product-of-your-own).
3. Add contract checks that fail if a tool schema change would break existing callers.
4. Report agent actions to Access so administrators have a complete audit trail.

If your product needs a database, [`@agent-kit/database`](https://github.com/levanify/agent-kit/blob/main/docs/database.md) gives it what ours use: Postgres built in or on a server with the same SQL, migrations that run once, and large files in the database or in a bucket. It isn't on npm. Take `agent-kit-database-….tgz` from the [release of Kit](https://github.com/levanify/agent-kit/releases/tag/v%kit%). The template doesn't use it yet: it keeps its data in a SQLite file.

Read the [product contract](https://github.com/levanify/agent-kit/blob/main/docs/product-contract.md) for the full specification. [Agent Video](https://github.com/levanify/agent-video-sdk) is the smallest complete reference implementation.
