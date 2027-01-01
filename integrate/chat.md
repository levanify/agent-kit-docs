# Add a chat

[Harness](/sdks/harness) runs Claude, GPT, and Gemini—each on its provider's official runtime—and gives your app one unified conversation and event stream. When connected to [Agent Kit](./kit), models automatically get access to every product the signed-in user has approved, with no glue code required.

## Run the server

Run Harness either as a standalone service or mounted inside your existing Node server:

- **Standalone server:** configure the three `AGENT_ACCESS_…` environment variables along with `KIT_MCP=https://kit.example.com/mcp`. Follow the [Harness README](https://github.com/levanify/agent-harness-sdk#start) for full instructions.
- **Inside your Node server:** pass the same options to `createHarnessServer` from `@levanify/harness-server`, and hand requests to `harness.app.fetch(request)`. It takes a web `Request` and gives a `Response`, so it works in every framework. The packages are files of each release, and your `package.json` has to [name all of them](https://github.com/levanify/agent-harness-sdk#put-it-in-your-app). See [`server/harness.ts`](https://github.com/levanify/agent-kit-demo-app/blob/main/server/harness.ts) in the demo for a working example.

Run only one copy of it on a database. When you update, stop the old one before you start the new one.

In Access, Harness's agent endpoint ends in **`/v1`** rather than `/mcp`. Picking Harness from `pnpm agent-access connect` configures this automatically.

::: warning Add Kit to `HARNESS_TRUSTED_HOSTS`
As a security precaution, Harness blocks calls to `localhost` and private networks unless you explicitly allow them (for example, `localhost:4600`). Without this setting, models won't see your products.
:::

## Build the UI

Use `createHarnessClient` to start conversations and send messages, and `useConversation` to keep a React UI synced with the event stream. See [Put it in your app](https://github.com/levanify/agent-harness-sdk#put-it-in-your-app) for usage, or inspect [`web/Chat.tsx`](https://github.com/levanify/agent-kit-demo-app/blob/main/web/Chat.tsx) in the demo for a complete implementation.

Your chat UI needs to render three things:

- **Messages and tool activity:** what was said and which tools ran.
- **Pending user input:** approval prompts or clarifying questions, where the user can allow once, always allow, or deny.
- **Turn status:** completed, failed (with the error message), or stopped.

Streams resume automatically from where they left off after a page reload or dropped connection.

## Share screen context with the model

Pass `context` alongside a message—for example, `"The user is looking at the base Fjord launch."` Context is sent only to the model and is never shown as something the user typed.

If you run both Brain and Memory, clarify when to use each in your system instructions:

```txt
- Brain: what the company knows. Look here before you answer questions about the company, and name the source.
- Memory: what you know about this user.
```

## Before opening to users

- Use provider API keys. Model labs prohibit backing a multi-user product with personal subscriptions.
- An agent or script that is connected to Harness with `write` may also answer approvals, and may set a conversation to `approval: "auto"`. After that nobody is asked. Give it only `read` if you don't want that.
- Set `HARNESS_PRICES` to deduct credits from an organization when using your shared API keys.
- Review [what is tested and what is not](https://github.com/levanify/agent-harness-sdk#what-is-tested-and-what-is-not) in Harness.

Next: [embed products in your app](./embed).
