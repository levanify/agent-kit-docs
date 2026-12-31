# Make a product of your own

Any server with MCP tools can be a product in Agent Kit. It gets the same sign-in, permits and list of actions as Tables or CRM. Kit does not have to know about it.

## Start from the template

[agent-kit-new-template](https://github.com/levanify/agent-kit-new-template) is a small product that works. It has sign-in, tools, a panel, tests, and the checks that let an agent work on it alone. Clone it, or choose **Use this template** on GitHub. Then:

```sh
pnpm install
pnpm new invoices --title "Invoices" --port 4630
```

Now give this to your agent:

```txt
This is a new product for Agent Kit. It keeps our invoices.
Read AGENTS.md and docs/new-product.md first.
Ask me what an invoice needs to have.
```

[From this repository to a product](https://github.com/levanify/agent-kit-new-template/blob/main/docs/new-product.md) has the steps, also for people.

## Connect it

In the folder of Access, with the address where your product runs:

```sh
pnpm agent-access connect --name Invoices --url https://invoices.example.com \
  --handle invoices --scopes read,write --out invoices.env
pnpm agent-access permit invoices --to "Acme" --scopes read,write
```

Start your product with `invoices.env`. The **handle** is what the names of its tools begin with in Kit: `create_invoice` becomes `invoices_create_invoice`. Whoever allowed all future work products has it from now on.

## A product that you have already

1. Take people and agents from Access with [`@agent-access/client`](https://github.com/levanify/agent-access-sdk/blob/main/docs/connect.md).
2. Say what each tool needs, for example whether it only reads. [`@agent-kit/product`](https://github.com/levanify/agent-kit/blob/main/docs/product-contract.md#connect-a-product-of-your-own) has the types.
3. Add the check that fails when a change of a tool would break people who use it.
4. Report what agents did, so that administrators see it.

The [product contract](https://github.com/levanify/agent-kit/blob/main/docs/product-contract.md) explains each of these. [Agent Video](https://github.com/levanify/agent-video-sdk) is the smallest complete example.
