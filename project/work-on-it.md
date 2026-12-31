# Contribute with an agent

Every Agent Kit repository is structured so a coding agent can work on it independently. You describe what you want changed, and the [automated checks](./checks) verify the result.

## Modify a product

Clone the repository, start your coding agent inside it, and give it a clear task:

```txt
Read AGENTS.md first. In Tables, let people sort a view by two fields.
Write the test first. Run pnpm check before you finish,
and open a pull request that says what changes for people.
```

Every repository's `AGENTS.md` follows the same layout:

| Section | What it answers |
| --- | --- |
| Commands | How do I verify I'm done? |
| **Where things go** | Which files should I edit for this change? |
| **Rules** | What invariants must hold, and which check enforces each one? |
| Judgment | What requires human judgment beyond automated checks? |

If an agent gets stuck, it stops and explains the blocker in the pull request. It must never weaken a check to make tests pass—and GitHub's guard workflow blocks any PR that tries.

## Create a new product

Start from [agent-kit-new-template](https://github.com/levanify/agent-kit-new-template), which already includes a web UI, MCP and HTTP endpoints, sign-in, sharing, tests, CI checks, and automated releases:

```sh
git clone https://github.com/levanify/agent-kit-new-template.git invoices
cd invoices
pnpm install
pnpm new invoices --title "Invoices" --port 4630
pnpm check
```

Then follow [Build your own product](/integrate/your-product) to customize and connect it.

## Where to start

| Area | Repository |
| --- | --- |
| A specific product | Linked from its [SDK page](/sdks/) |
| Identity, sign-in, and permits | [agent-access-sdk](https://github.com/levanify/agent-access-sdk) |
| The MCP gateway and shared repo rules | [agent-kit](https://github.com/levanify/agent-kit) |
| Local orchestration, setup script, and demo app | [agent-kit-demo-app](https://github.com/levanify/agent-kit-demo-app) |
| This documentation site | [agent-kit-docs](https://github.com/levanify/agent-kit-docs) |

## Releasing a version

Releases use plain version numbers like `0.4.1`. Bump the version, document what changed for users, and merge (`AGENTS.md` shows where). The release is made from a git tag, and GitHub attaches the build artifacts—nothing is uploaded by hand.
