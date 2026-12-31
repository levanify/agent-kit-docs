# Set up with an agent

Paste this prompt into Claude Code, Codex, Cursor, or any coding agent that can run terminal commands. Run it inside your app's directory, or in an empty folder if you're starting fresh.

```txt
Set up Agent Kit for me. Read
https://raw.githubusercontent.com/levanify/agent-kit-demo-app/main/SETUP.md
and follow it. Ask me which products I want before you start.
If there is an app in this folder, connect it too,
so that people sign in once for everything.
```

The agent will ask a few quick questions, start the products you choose, connect your app, and give you the URLs to open.

## What the agent will ask

- Which products you want to install. [Choose your products](./choose) can help you decide.
- Your team or company name, plus your name and email address.
- Whether to run everything locally on this machine or connect to products hosted on your server.

You'll need Node 26, pnpm, and Git on macOS, Linux, or Windows with WSL. Office and Doc Parser also require Docker.

## What stays in your hands

- **Signing in.** The agent tells you which file contains your owner key. Paste it once in your browser to sign in.
- **Model API keys.** You add keys to a config file yourself—never paste them into chat.
- **Agent permissions.** Each person chooses what their agents can access in Access, and can revoke access at any time.

## Other prompts to try

**Just run the demo** to look around first:

```txt
Clone https://github.com/levanify/agent-kit-demo-app
and start the demo as its README says.
Tell me where to open it and how to sign in.
```

**Add more products later:**

```txt
Add Office and Brain to our Agent Kit. The guide is
https://raw.githubusercontent.com/levanify/agent-kit-demo-app/main/SETUP.md
```

**Connect a feature in your app:**

```txt
In our app, add a button that makes a table in Agent Tables
from the current order, for the person who is signed in.
Read integrate/your-app.md in
https://github.com/levanify/agent-kit-docs first.
```

**Build your own product:**

```txt
Make a product for invoices that works in our Agent Kit. Start from
https://github.com/levanify/agent-kit-new-template
and read its AGENTS.md first.
```

## Prefer to do it manually?

The [setup guide](https://github.com/levanify/agent-kit-demo-app/blob/main/SETUP.md) works for humans too. It uses a helper script to download, start, and wire up the products for you.

This guide is for running locally on your own machine. To share Agent Kit with a team, [deploy it to a server](/integrate/deploy). The setup program installs [slightly older versions](/project/releases#the-demo) than the ones on these pages.
