# Build your own product

Any server that exposes MCP tools can plug into Agent Kit. It automatically gets the same single sign-in, admin permits, and audit logging as Tables or CRM—with zero changes to Kit itself.

## Start from the template

[agent-kit-new-template](https://github.com/levanify/agent-kit-new-template) is a small working product complete with sign-in, sharing, MCP tools, an HTTP API, an interactive panel, tests, and the automated checks agents need to work on it independently. Clone it or click **Use this template** on GitHub, then scaffold your product:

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

You describe each action once, and the template makes the MCP tool, the HTTP address, and the OpenAPI document from it. Data is in Postgres, built in or on a server. Like our own products, the template is written with [Effect](https://effect.website). [Effect in Agent Kit](https://github.com/levanify/agent-kit/blob/main/docs/effect.md) shows the patterns, each with a small example.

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

1. Authenticate people and agents through Access using [`@agent-access/client`](https://github.com/levanify/agent-access-sdk/blob/main/docs/connect.md). [Install `effect` beside it](./your-app#install-the-client).
2. Declare the scope each tool requires (such as read-only vs. write) using the types in [`@agent-kit/product`](https://github.com/levanify/agent-kit/blob/main/docs/product-contract.md#connect-a-product-of-your-own).
3. Add contract checks that fail if a tool schema change would break existing callers.
4. Report agent actions to Access so administrators have a complete audit trail.

If your product needs a database, [`@agent-kit/database`](https://github.com/levanify/agent-kit/blob/main/docs/database.md) gives it what ours use: Postgres built in or on a server with the same SQL, migrations that run once, and large files in the database or in a bucket.

Neither `@agent-kit/product` nor `@agent-kit/database` is on npm. Take `agent-kit-product-….tgz` and `agent-kit-database-….tgz` from the [release of Kit](https://github.com/levanify/agent-kit/releases/tag/v%kit%). You can use both without Effect. Only their entries that end in `/effect`, or go on after it, need `effect` beside them, in exactly the version 4.2.3, and `@agent-kit/product/effect/node` also `@effect/platform-node` in the same version.

Read the [product contract](https://github.com/levanify/agent-kit/blob/main/docs/product-contract.md) for the full specification. [Agent Video](https://github.com/levanify/agent-video-sdk) is the smallest complete reference implementation.
