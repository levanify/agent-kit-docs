# Mail

An email client for Gmail and Outlook that you run yourself, with one inbox for all accounts.

[Source](https://github.com/levanify/agent-mail-sdk) · [v%mail%](https://github.com/levanify/agent-mail-sdk/releases/tag/v%mail%) · Node 26 · port 3000 · [everything it offers](/reference/sdks/mail)

**Use it when** you want your own page for several mailboxes. Drafts stay with Gmail or Outlook, so you can go on in their apps.

::: warning No tools for agents
Mail is not part of Agent Kit. Google has strict rules for AI that reads mail, so agents cannot reach it.
:::

::: warning Not tried with real mailboxes
It was tested with made-up mail and simulated answers of Google and Microsoft. Use it for yourself, on one server, and [read what is still open](https://github.com/levanify/agent-mail-sdk/blob/main/docs/release.md).
:::

[Try the demo](https://github.com/levanify/agent-mail-sdk#try-it-locally) · [Connect Gmail and Outlook](https://github.com/levanify/agent-mail-sdk/blob/main/docs/setup.md) · [From code](https://github.com/levanify/agent-mail-sdk/blob/main/docs/sdk.md)

## Good to know

- Nothing is sent before you looked at it and pressed **Send now**.
- If the answer of Gmail or Outlook gets lost, Mail says so and does not send again. Look into Sent first.
- Being in the same organization never opens a mailbox to somebody else.
