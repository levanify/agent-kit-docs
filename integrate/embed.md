# Show products in your app

There are three ways. Start with a link, and use the others when you need them.

| | Good for | What it takes |
| --- | --- | --- |
| **A link** | Most apps | Nothing. The person is signed in there already |
| **A frame** | One window with everything, as in the demo | A small proxy in front of each product |
| **A React component** | An editor that is part of your page | React, and a server at the same address or for your own app |

## A link

Every product gives you the address of what you made: `address` in Tables and Whiteboard, `url` in Office and Sites. Kanban gives none: link to its first page. To make sure that somebody is signed in when they arrive, go through the sign-in:

```txt
http://localhost:4500/access/signin?return=/%23a_9b88…
```

Whoever is signed in to Access already goes straight to the base. Encode the `#` as `%23`. `signedIn(address)` in [the helper](./your-app#make-the-call) makes such a link from any address.

## A frame

Products refuse to be shown in a frame. That protects people from pages that trick them into clicking. There is no setting to allow your app yet.

The demo puts a small proxy in front of each product, which changes the header `Content-Security-Policy` so that only the demo may show it. See [`server/proxy.ts`](https://github.com/levanify/agent-kit-demo-app/blob/main/server/proxy.ts). It passes WebSockets on too.

Two rules make sign-in work inside a frame:

1. **Same site.** Your app, Access and the products must be below one domain, such as `app.example.com` and `tables.example.com`. Browsers do not send cookies to a frame from another site. On your computer, `localhost` with different ports counts as one site. `localhost` and `127.0.0.1` do not.
2. **The product knows its outside address.** Set [its own address](/reference/settings#each-product) to the one of the proxy.

## A React component

| Package | Component | Guide |
| --- | --- | --- |
| `@agent-tables/react` | `BaseEditor` | [In your own app](https://github.com/levanify/agent-tables-sdk#in-your-own-app) |
| `@agent-whiteboard/react` | `BoardEditor` | [For developers](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/developers.md#the-editor) |
| `@office/react` | The workspace with all files | [Put it in your app](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/put-it-in-your-app.md) |
| `agent-crm-sdk/react` | Queue, timeline and board | [README](https://github.com/levanify/agent-crm-sdk#develop) |

The editors of Tables and Whiteboard also work without a server. With one, they run only on a page from the same address as that server. Office lets you name your pages.

The packages are not on npm. Use them from a checkout.
