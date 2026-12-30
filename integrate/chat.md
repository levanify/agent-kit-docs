# Add a chat

[Harness](/sdks/harness) runs Claude, GPT and Gemini, each in its own lab's program, and gives your app one conversation with one stream of events. Connected to [Agent Kit](./kit), the models can use every product that the person allowed. You write no code for that.

## The server

Run Harness as a server of its own, or inside your Node server.

- **Its own server:** set the three `AGENT_ACCESS_…` settings, and `KIT_MCP=https://kit.example.com/mcp`. The [README of Harness](https://github.com/levanify/agent-harness-sdk#start) has the steps.
- **Inside yours:** `createHarnessServer` of `@levanify/harness-server` takes the same as options. The demo does this in [`server/app.ts`](https://github.com/levanify/agent-kit-demo-app/blob/main/server/app.ts).

In Access, the address for agents of this project ends in **`/v1`**, not `/mcp`. Choosing Harness from the list of `connect` does that.

::: warning Name Kit in `HARNESS_TRUSTED_HOSTS`
Harness does not call addresses on your own computer or a private network unless you name them, as `localhost:4600`. That is a protection. Without it, the models do not see your products.
:::

## The page

`createHarnessClient` starts conversations and sends messages, and `useConversation` keeps a React page up to date. [Put it in your app](https://github.com/levanify/agent-harness-sdk#put-it-in-your-app) shows both. [`web/Chat.tsx`](https://github.com/levanify/agent-kit-demo-app/blob/main/web/Chat.tsx) of the demo is a whole chat.

Three things a page has to show:

- **What was said**, and which tools were used.
- **What waits for the person:** an approval, or a question. They allow it once, always, or not at all.
- **How a turn ended:** done, failed with a message, or stopped.

The stream goes on where it was after a reload or a lost connection.

## Tell the model what the person sees

Send `context` with a message, such as "The user is looking at the base Fjord launch." It is for the model only, and never looks like something that the person said.

If you use Brain and Memory, say in the instructions when to use which:

```txt
- Brain: what the company knows. Look here before you answer questions about the company, and name the source.
- Memory: what you know about this user.
```

## Before others use it

- Use API keys. The labs do not allow personal logins behind a product for others.
- `HARNESS_PRICES` takes credits from an organization for your shared keys.
- Read [what is tested and what is not](https://github.com/levanify/agent-harness-sdk#what-is-tested-and-what-is-not).

Next: [show products in your app](./embed).
