# Call products from your app

Your app can create a Tables base, edit a spreadsheet, or search Brain on behalf of the signed-in user. All you need are three things: register your app in Access, get the user's permission, and fetch a short-lived pass for each request.

Complete [Single sign-in](./sign-in) before starting here.

## Install the client

If your agent already ran [the setup guide](/start/set-up), you can skip this step. `@agent-access/client` isn't published to npm yet—download the tarball from the Access release and commit it to your repository:

```sh
mkdir -p vendor
curl -fL -o vendor/agent-access-client-%access%.tgz \
  https://github.com/levanify/agent-access-sdk/releases/download/v%access%/agent-access-client-%access%.tgz
pnpm add ./vendor/agent-access-client-%access%.tgz
pnpm add --save-exact effect@4.2.3
```

The client needs `effect`, in exactly this version, and nothing else. You don't have to know Effect to use it. It runs on your server: in Node and in Cloudflare Workers.

## Register your app in Access

From your `agent-access-sdk` folder:

```sh
pnpm agent-access connect --server http://localhost:8788 \
  --name "My app" --url http://localhost:3000 --agents none --out ../your-app/.env
```

Use `--agents none` when external agents shouldn't connect to your app. If you want agents to call your app as well, [build it as a product](./your-product) instead.

## Sign people in

```ts
import { readPeople } from "@agent-access/client";

// Create one instance for the whole process.
const people = readPeople(process.env, {
  project: "my-app", // Prefix used for session cookie names.
  origin: "http://localhost:3000",
  resource: "http://localhost:3000/mcp", // Agent endpoint URL (any URL if agents don't connect).
  scopes: ["read", "write"],
});

export async function handle(request: Request): Promise<Response> {
  const answer = await people.handle(request); // Handles /access/signin, /access/callback, /access/signout
  if (answer) return answer;
  const who = await people.who(request);
  if (!who) return people.ask(request); // Redirects to sign in, then back to this page.
  return new Response(`Hello ${who.person.name}`);
}
```

Call `people.who` on every request instead of caching the result yourself. The client caches it for one minute, ensuring that removing a user in Access takes effect within a minute.

The client uses standard Web `Request` and `Response` objects, matching Hono, Next.js, and Cloudflare Workers. If you use Node's built-in `http` server or Express, copy the short adapter at the bottom of [`examples/app/server.js`](https://github.com/levanify/agent-kit-docs/blob/main/examples/app/server.js).

**Signing out** works via a `POST` form to `/access/signout` from your own page. It ends the session in your app only and redirects to `/`. Make sure `/` is viewable without signing in—otherwise the browser bounces back to Access (where the user is still signed in) and logs them right back in.

## Ask for permission

Before your app can act in Tables for someone, they need to approve it. Check whether they've already granted access, and link them to the approval page if not:

```ts
export async function linkToAllow(person: string): Promise<string | undefined> {
  const products = await people.passes?.reachable(person);
  // [{ name: "Tables", resource: "http://localhost:4500/mcp", allowed: null }, …]
  const tables = products?.find(({ name }) => name === "Tables");
  if (!tables || tables.allowed) return undefined;
  return people.passes?.page(tables.resource, "http://localhost:3000/");
}
```

Display that URL as an "Allow Tables" link. Access asks the user which organization to grant access to and what scopes your app can use, then sends them back. They can revoke permission anytime under **Your agents**.

**Need multiple products? Ask once.** Request access to Agent Kit instead of individual products, and the same approval screen covers all of them. Tool names then use Kit's prefixed format, like `tables_edit_base`.

## Call a product {#make-the-call}

This helper fetches a pass, sends the request, and throws clear errors if anything goes wrong. It looks up each product's URL automatically. Copy it straight into your app:

<<< ../examples/app/products.js

Always fetch a pass before each request instead of storing it yourself—the client reuses the same pass until it expires.

## Four real calls

**Create a base in Tables.** Every edit in a batch succeeds together, or none of them apply.

```ts
import { productsFor, signedIn } from "./products.js";

export async function hiring(person: string): Promise<string> {
  const products = productsFor(people, person);
  const { base, revision, address } = await products.http("tables", "/bases", { title: "Hiring" });
  await products.http("tables", `/bases/${base}/edits`, {
    revision,
    says: "Set up applicants",
    edits: [
      { edit: "addTable", name: "Applicants", fields: [
        { name: "Name", kind: "text" },
        { name: "Stage", kind: "choice", options: ["New", "Interview", "Offer"] },
      ] },
      { edit: "addRecords", table: "Applicants", records: [{ values: { Name: "Ada", Stage: "New" } }] },
    ],
  });
  return signedIn(address);
}
```

**Add a row to an existing table.** Look up the base, read its `revision`, and include it with the edit.

```ts
export async function addOrder(person: string, order: { id: string; item: string; count: number }) {
  const { http } = productsFor(people, person);
  const { bases } = await http("tables", "/bases?text=Orders");
  // [{ id: "a_c6b6…", title: "Orders", revision: 1, role: "owner", address: "http://localhost:4500/#a_c6b6…", … }]
  const base = bases[0].id;
  const { revision } = await http("tables", `/bases/${base}`);
  // { title: "Orders", revision: 1, tables: [{ name: "Orders", records: 0, fields: [{ name: "Item", kind: "text", … }] }], … }
  await http("tables", `/bases/${base}/edits`, {
    revision,
    says: `Add order ${order.id}`,
    operationKey: `add-order-${order.id}`, // Retrying the same order is a no-op.
    edits: [{ edit: "addRecords", table: "Orders", records: [{ values: { Item: order.item, Count: order.count } }] }],
  });
  // { revision: 2, change: "h_07e2…", made: ["r_124o…"] }
}
```

Note that creating a base returns its ID as `base`, while listing bases returns it as `id`. Store the ID in your app if titles might change. Read rows with `GET /bases/:base/records?table=Orders`, which returns `{ records: [{ id, values: { Item: "Bell", Count: 3 } }], count: 1 }`.

**Search Brain.**

```ts
export async function ask(person: string, query: string): Promise<unknown> {
  const products = productsFor(people, person);
  const { brains } = await products.http("brain", "/brains");
  const { passages } = await products.http("brain", `/brains/${brains[0].id}/search`, { query });
  return passages;
}
```

**Publish a site.** Sites exposes an MCP interface only, so call it as a tool:

```ts
export async function launch(person: string): Promise<void> {
  const products = productsFor(people, person);
  const site = await products.tool("sites", "create_site", {
    name: "Launch",
    files: [{ path: "index.html", content: "<!doctype html><title>Launch</title><h1>Soon</h1>" }],
  });
  await products.tool("sites", "publish_site", { site: site.slug });
}
```

Browse the [full SDK reference](/reference/sdks/) for every available tool and endpoint, or read [`examples/app/server.js`](https://github.com/levanify/agent-kit-docs/blob/main/examples/app/server.js) for a complete working example.

## Good to know

- **Validate `Origin` on form posts.** Any endpoint in your app that modifies a product should reject requests whose `Origin` header doesn't match your app, protecting against cross-site form submissions.
- **Agents have tighter limits than humans.** Apps and agents can't share items, permanently delete them, or create a new Brain—let the user do those actions in the product UI.
- **Items belong to the signed-in user.** Anything your app creates appears immediately in that user's workspace.
- **Always pass `revision` on writes.** If someone edited the item since you last read it, the write is rejected—read the latest version and try again.
- **Retry safely.** Learn [how to retry a request](/reference/api#trying-again-after-a-lost-answer) without duplicating changes.

Next: [add a chat](./chat).
