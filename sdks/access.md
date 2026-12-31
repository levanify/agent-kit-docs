# Access

Single sign-in, user management, and admin controls for every product—plus fine-grained control over what each user's agents can do.

[Source](https://github.com/levanify/agent-access-sdk) · [v%access%](https://github.com/levanify/agent-access-sdk/releases/tag/v%access%) · Node 26 · port 8788 · [Full reference](/reference/sdks/access)

**Use Access when** you have multiple users, run multiple products, or want [Agent Kit](/integrate/kit). If it's just you using a single product, an owner key is enough.

[Get started](/integrate/sign-in) · [Integrate into your product](https://github.com/levanify/agent-access-sdk/blob/main/docs/connect.md) · [Self-hosting and settings](https://github.com/levanify/agent-access-sdk/blob/main/docs/self-hosting.md)

## Core concepts

| Concept | Description |
| --- | --- |
| **Person** | Signs in with Google, corporate SSO (Entra ID, Okta, or any OpenID Connect provider), or email and password |
| **Organization** | Has administrators, members, and groups |
| **Product** | A connected Agent Kit product or your own app |
| **Permit** | Controls which organizations or groups can use a product through Agent Kit, and whether they can read, write, or publish |
| **Agent** | A connected assistant acting for one user—everyone can view and revoke their own under **Your agents** |
| **Agent action** | Audit log of who did what, through which app, and whether it succeeded (visible to admins, retained for 90 days) |
| **Credits** | Organization-level balance that products can deduct for metered operations |

## Use your existing sign-in {#use-the-sign-in-you-have}

If you're embedding a product inside an app that already authenticates users, you don't need Access. Set these two environment variables on the product:

```sh
HOST_APP_URL=https://app.example.com/signin   # your endpoint that signs a token
HOST_APP_SECRET=…                             # shared secret (at least 32 characters)
```

Then sign a short-lived token from your backend:

```ts
import { signHostPerson } from "@agent-access/client";

declare const user: { id: string; name: string }; // From your own authentication.
declare const secret: string; // HOST_APP_SECRET

const token = await signHostPerson(secret, "https://tables.example.com", {
  id: user.id,
  name: user.name,
  organizations: [{ id: "acme", name: "Acme" }],
});
// Redirect the browser to https://tables.example.com/access/enter?token=…&return=/
```

Tokens expire after at most one hour. Note that Agent Kit requires Access and doesn't support host-app sign-in.

## Where the data is

In a SQLite file, or on a Postgres server that `DATABASE_URL` names. With Postgres you can run several copies. Access doesn't move from one to the other by itself, so [choose before you start](/integrate/data).

## Limitations

- Supports one corporate SSO provider per server, not per organization.
- No SCIM or SAML support.
