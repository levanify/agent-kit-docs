# Embed products in your app

You have three options for showing products alongside your app. Start with a simple link, and reach for an iframe or React component only when you need tighter integration.

| Option | Best for | Setup required |
| --- | --- | --- |
| **A link** | Most apps | None—users are already signed in |
| **A frame** | Keeping everything in one window, like the demo | A lightweight reverse proxy in front of each product |
| **A React component** | Rendering an editor directly inside your page | React, plus a same-origin or custom-configured backend |

## A link

Most products return a direct URL for items you create (`address` in Tables and Whiteboard; `url` in Office and Sites). Kanban doesn't return item URLs—link to its home page instead. To ensure users arrive signed in automatically, route links through `/access/signin`:

```txt
http://localhost:4500/access/signin?return=/%23a_9b88…
```

Anyone already signed in to Access is redirected straight to the base. Be sure to URL-encode `#` as `%23`, or use `signedIn(address)` from [the helper](./your-app#make-the-call) to build the URL automatically.

## A frame

Products block iframe embedding by default to protect users from clickjacking, and there isn't a built-in setting to allow specific parent origins yet.

The demo solves this with a small reverse proxy in front of each product that updates the `Content-Security-Policy` header so only the demo can frame it (while also forwarding WebSockets). See [`server/proxy.ts`](https://github.com/levanify/agent-kit-demo-app/blob/main/server/proxy.ts).

Two requirements apply for sign-in to work inside an iframe:

1. **Same site.** Your app, Access, and every framed product must share a parent domain, such as `app.example.com` and `tables.example.com`. Browsers block third-party session cookies inside iframes. Locally, different ports on `localhost` count as the same site—but `localhost` and `127.0.0.1` do not.
2. **Public origin configured.** Set each product's [origin setting](/reference/settings#each-product) to the URL of the proxy.

## A React component

| Package | Component | Guide |
| --- | --- | --- |
| `@agent-tables/react` | `BaseEditor` | [In your own app](https://github.com/levanify/agent-tables-sdk#in-your-own-app) |
| `@agent-whiteboard/react` | `BoardEditor` | [For developers](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/developers.md#the-editor) |
| `@office/react` | Full document workspace | [Put it in your app](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/put-it-in-your-app.md) |
| `agent-crm-sdk/react` | Queue, timeline, and board | [README](https://github.com/levanify/agent-crm-sdk#develop) |

The Tables and Whiteboard editors can run standalone without a backend. When connected to a server, they must be served from the same origin as that server. Office lets you configure allowed origins.

These packages aren't on npm yet—install them from a local checkout.
