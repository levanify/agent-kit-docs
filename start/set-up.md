# Set it up with your agent

Give this to Claude Code, Codex, Cursor or another agent that can run commands. Start it in the folder of your app, or in an empty one.

```txt
Set up Agent Kit for me. Read
https://raw.githubusercontent.com/levanify/agent-kit-demo-app/main/SETUP.md
and follow it. Ask me which products I want before you start.
If there is an app in this folder, connect it too,
so that people sign in once for everything.
```

The agent asks a few questions, starts the products you want, connects your app and tells you where to open everything.

## What it will ask

- Which products you want. [Choose your products](./choose) helps you decide.
- What your company or team is called, and your name and email address.
- Whether to run it on this computer, or to connect products on your server.

You need Node 26, pnpm and Git, on macOS, Linux or WSL. Office and Doc Parser also need Docker.

## What stays with you

- **Signing in.** The agent tells you which file has your owner key. You paste it once, in your browser.
- **Keys for models.** You put them in a file yourself, and never in the chat.
- **What agents may do.** Each person decides that on a page of Access, and can take it back there.

## Other prompts

**Only the demo**, to look around first:

```txt
Clone https://github.com/levanify/agent-kit-demo-app
and start the demo as its README says.
Tell me where to open it and how to sign in.
```

**Add something later:**

```txt
Add Office and Brain to our Agent Kit. The guide is
https://raw.githubusercontent.com/levanify/agent-kit-demo-app/main/SETUP.md
```

**Let your app do more:**

```txt
In our app, add a button that makes a table in Agent Tables
from the current order, for the person who is signed in.
Read integrate/your-app.md in
https://github.com/levanify/agent-kit-docs first.
```

**Make a product of your own:**

```txt
Make a product for invoices that works in our Agent Kit. Start from
https://github.com/levanify/agent-kit-new-template
and read its AGENTS.md first.
```

## Without an agent

The [guide for agents](https://github.com/levanify/agent-kit-demo-app/blob/main/SETUP.md) works for people too. It uses a program that gets the products, starts them and connects them.

This is for your own computer. For other people, [put it on a server](/integrate/deploy).
