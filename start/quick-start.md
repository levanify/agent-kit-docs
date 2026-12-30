# Run the demo

The demo is one app with a chat and the products beside it. It has example data and a tour that needs no AI key.

## What you need

| | Why |
| --- | --- |
| [Node](https://nodejs.org) 26 and [pnpm](https://pnpm.io) | They run almost everything |
| Git | Gets the products |
| [Docker](https://www.docker.com), running | For Office's database, and for Doc Parser |
| About 8 GB of free memory | Mostly for Doc Parser |

## Start it

```sh
git clone --branch v%demo% https://github.com/levanify/agent-kit-demo-app.git
cd agent-kit-demo-app
pnpm install
pnpm run setup
pnpm run build
pnpm start
```

Write `pnpm run setup` in full. The short form is a command of pnpm itself.

The first start also downloads Doc Parser, which has several gigabytes. The app opens before that is done. At the end the terminal shows the address and an owner key.

## Sign in and take the tour

1. Open [localhost:5200](http://localhost:5200).
2. Choose **I run this server** and paste the owner key. You are Mia Holm of Halden Capital, a made-up investment firm.
3. Allow the demo to use Agent Kit for this organization.
4. Choose **Take the tour**, and press **Run the analysis**.

Each step turns green when its result was read back and checked. [The tour](./tour) explains them.

## Add a model

Choose **Your kit** and save a key for Claude, GPT or Gemini. It is encrypted, and only you use it. The chat and the last step of the tour work from then on.

Choosing fewer products, keys for everybody, stopping, and deleting all data: see the [README of the demo](https://github.com/levanify/agent-kit-demo-app). Something in the way? See [When something goes wrong](/integrate/troubleshooting).
