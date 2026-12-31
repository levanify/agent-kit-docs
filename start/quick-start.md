# Run the demo

The demo bundles a chat interface alongside the workspace products, preloaded with sample data and a guided tour that runs without an AI API key.

## What you need

| Requirement | Why |
| --- | --- |
| [Node](https://nodejs.org) 26 and [pnpm](https://pnpm.io) | Runs almost every product |
| Git | Clones the repositories |
| [Docker](https://www.docker.com) (running) | Runs Office's database and Doc Parser |
| ~8 GB of free RAM | Mostly for Doc Parser |

## Start the demo

```sh
git clone --branch v%demo% https://github.com/levanify/agent-kit-demo-app.git
cd agent-kit-demo-app
pnpm install
pnpm run setup
pnpm run build
pnpm start
```

Type `pnpm run setup` in full—`pnpm setup` is a built-in pnpm command that does something else.

The first startup downloads Doc Parser (several gigabytes), though the app opens while that finishes in the background. When it's ready, the terminal prints the local URL and your owner key.

## Sign in and take the tour

1. Open [localhost:5200](http://localhost:5200).
2. Click **I run this server** and paste the owner key. You'll sign in as Mia Holm from Halden Capital, a fictional investment firm.
3. Approve the demo to access Agent Kit for your organization.
4. Click **Take the tour**, then press **Run the analysis**.

Each step turns green once its output has been read back and verified. See [Tour the demo](./tour) for what happens at each step.

## Add an AI model

Open **Your kit** and add an API key for Claude, GPT, or Gemini. Your key is stored encrypted and used only for your account. Once saved, you can use the chat and run the final step of the tour.

The demo installs [slightly older versions](/project/releases#the-demo) of the products than the ones on these pages.

To run fewer products, configure shared keys, stop the demo, or wipe its data, see the [demo README](https://github.com/levanify/agent-kit-demo-app). Run into an issue? Check [Troubleshooting](/integrate/troubleshooting).
