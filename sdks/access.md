# Access

One sign-in, one list of people and one admin page for every product. It also decides what each person's agents may do.

[Source](https://github.com/levanify/agent-access-sdk) · [v%access%](https://github.com/levanify/agent-access-sdk/releases/tag/v%access%) · Node 26 · port 8788 · [everything it offers](/reference/sdks/access)

**Use it when** several people use a product, one person uses several products, or you want [Agent Kit](/integrate/kit). Alone with one product, an owner key is enough.

[Start it](/integrate/sign-in) · [Use it in your product](https://github.com/levanify/agent-access-sdk/blob/main/docs/connect.md) · [Run it, and all settings](https://github.com/levanify/agent-access-sdk/blob/main/docs/self-hosting.md)

## What it knows

| | |
| --- | --- |
| **Person** | Signs in with Google, a company account (Entra ID, Okta, any OpenID Connect) or a password |
| **Organization** | Has administrators, members and groups |
| **Product** | A server that is connected to it, or an app of yours |
| **Permit** | Which organization or group may use a product through Agent Kit, and whether to read, write or publish |
| **Agent** | An app that works for one person. Everybody sees and removes their own under **Your agents** |
| **Agent action** | Who did what with which app, and how it ended. For administrators, kept for 90 days |
| **Credits** | Belong to an organization. Products take some off for what costs money |

## Use the sign-in you have

If a product is part of an app that signs people in already, you do not need Access. Set these two in the product:

```sh
HOST_APP_URL=https://app.example.com/signin   # your page that makes a token
HOST_APP_SECRET=…                             # at least 32 characters. Both know it
```

Your server says who is there:

```ts
import { signHostPerson } from "@agent-access/client";

declare const user: { id: string; name: string }; // From your own sign-in.
declare const secret: string; // HOST_APP_SECRET

const token = await signHostPerson(secret, "https://tables.example.com", {
  id: user.id,
  name: user.name,
  organizations: [{ id: "acme", name: "Acme" }],
});
// Send the browser to https://tables.example.com/access/enter?token=…&return=/
```

The token is good for an hour at most. Agent Kit needs Access and does not work this way.

## Limits

- One company sign-in for each server, not for each organization.
- No SCIM and no SAML.
