# Work on it with an agent

Every repository is made so that an agent can change it alone. You say what you want, and the [checks](./checks) say whether it is right.

## Change a product

Clone it, start your agent in its folder, and say what you want:

```txt
Read AGENTS.md first. In Tables, let people sort a view by two fields.
Write the test first. Run pnpm check before you finish,
and open a pull request that says what changes for people.
```

`AGENTS.md` has the same parts in every repository:

| Part | What it answers |
| --- | --- |
| Commands | How do I know that I am done? |
| **Where things go** | Which file do I change for this? |
| **Rules** | What must stay true, and which check enforces it? |
| Judgment | What can no check see? |

An agent that is stuck says so in the pull request. It must not change a check to get past it, and the guard on GitHub refuses that.

## Make a new product

Start from the [template](https://github.com/levanify/agent-kit-new-template). It has a page, MCP, HTTP, sign-in, sharing, tests, checks and releases already.

```sh
git clone https://github.com/levanify/agent-kit-new-template.git invoices
cd invoices
pnpm install
pnpm new invoices --title "Invoices" --port 4630
pnpm check
```

Then [make it yours](/integrate/your-product).

## Where to begin

| You want to change | Repository |
| --- | --- |
| One product | the one that its [page](/sdks/) links to |
| Who may do what, sign-in, permits | [agent-access-sdk](https://github.com/levanify/agent-access-sdk) |
| The one address for agents, and the rules for all repositories | [agent-kit](https://github.com/levanify/agent-kit) |
| How they are started together, and the setup program | [agent-kit-demo-app](https://github.com/levanify/agent-kit-demo-app) |
| This site | [agent-kit-docs](https://github.com/levanify/agent-kit-docs) |

## Release

Versions are plain numbers, such as 0.4.1. Raise the number, write down what changes for people, and merge. `AGENTS.md` says where. Then the release is made from the tag, and GitHub attaches its files. Nobody uploads files by hand.
