# Work in products from your app

Your app can create a base, write a spreadsheet or ask Brain for the person who is signed in. It needs three things: to be known in Access, the person's yes, and a pass for each request.

Do [One sign-in for all](./sign-in) first.

## Install the client

If your agent followed [the guide](/start/set-up), this is done. `@agent-access/client` is not on npm yet. Take it from the release of Access, and commit the file to your repository:

```sh
mkdir -p vendor
curl -fL -o vendor/agent-access-client-%access%.tgz \
  https://github.com/levanify/agent-access-sdk/releases/download/v%access%/agent-access-client-%access%.tgz
pnpm add ./vendor/agent-access-client-%access%.tgz
```

It has no dependencies and works in Node, Workers and browsers.

## Connect your app to Access

In the folder of Access:

```sh
pnpm agent-access connect --server http://localhost:8788 \
  --name "My app" --url http://localhost:3000 --agents none --out ../your-app/.env
```

`--agents none` is for an app that agents do not reach. Should they reach it, then [make it a product](./your-product).

## Sign people in

```ts
import { readPeople } from "@agent-access/client";

// One for the whole process.
const people = readPeople(process.env, {
  project: "my-app", // Part of the names of cookies.
  origin: "http://localhost:3000",
  resource: "http://localhost:3000/mcp", // Where agents reach your app. Any address if they cannot.
  scopes: ["read", "write"],
});

export async function handle(request: Request): Promise<Response> {
  const answer = await people.handle(request); // /access/signin, /access/callback, /access/signout
  if (answer) return answer;
  const who = await people.who(request);
  if (!who) return people.ask(request); // Sends them to sign in, and back to this page.
  return new Response(`Hello ${who.person.name}`);
}
```

Ask `people.who` on every request and do not keep the answer. It is remembered for a minute, and that is how fast a removal reaches you.

The client speaks `Request` and `Response`, as Hono, Next.js and Workers do. For Node's own server and Express, the end of [this example](https://github.com/levanify/agent-kit-docs/blob/main/examples/app/server.js) has the few lines between them.

**Signing out** is a form that posts to `/access/signout` from your own page. It ends the session in your app only, and leads to `/`. Let `/` be a page that people can see without signing in. Otherwise they are sent to Access, which still knows them, and are signed in again at once.

## Ask for permission

Nobody has allowed your app to work in Tables yet. See what is allowed, and link to the page where the person can say yes:

```ts
export async function linkToAllow(person: string): Promise<string | undefined> {
  const products = await people.passes?.reachable(person);
  // [{ name: "Tables", resource: "http://localhost:4500/mcp", allowed: null }, …]
  const tables = products?.find(({ name }) => name === "Tables");
  if (!tables || tables.allowed) return undefined;
  return people.passes?.page(tables.resource, "http://localhost:3000/");
}
```

Show the link as "Allow Tables". Access asks the person which organization it is for and what your app may do, then sends them back. They can take it back at any time under **Your agents**.

**For several products, ask once.** Allow Agent Kit instead of each product: the same page then offers all of them. The tools have the names that they have in Kit, such as `tables_edit_base`.

## Make the call

This helper asks for a pass, sends the request, and says clearly what went wrong. It finds the address of each product by itself. Copy it into your app:

<<< ../examples/app/products.js

Ask for a pass before each request and do not store it. The client gives the same one again while it is good.

## Four real calls

**Make a base in Tables.** Everything in one batch happens, or nothing does.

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

**Add a row to a table that is there.** Find the base, read its `revision`, and send that with the change.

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
    operationKey: `add-order-${order.id}`, // The same order again adds nothing.
    edits: [{ edit: "addRecords", table: "Orders", records: [{ values: { Item: order.item, Count: order.count } }] }],
  });
  // { revision: 2, change: "h_07e2…", made: ["r_124o…"] }
}
```

The ID of a base is `base` when you make one, and `id` in the list. Keep it in your app if titles can change. `GET /bases/:base/records?table=Orders` reads the rows: `{ records: [{ id, values: { Item: "Bell", Count: 3 } }], count: 1 }`.

**Ask Brain.**

```ts
export async function ask(person: string, query: string): Promise<unknown> {
  const products = productsFor(people, person);
  const { brains } = await products.http("brain", "/brains");
  const { passages } = await products.http("brain", `/brains/${brains[0].id}/search`, { query });
  return passages;
}
```

**Publish a site.** Sites has no HTTP API, so this calls a tool.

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

[Everything that each product offers](/reference/sdks/) has the names of all tools and addresses. For a whole small app, read [`examples/app/server.js`](https://github.com/levanify/agent-kit-docs/blob/main/examples/app/server.js).

## Good to know

- **Check who sends a form.** A button of yours that works in a product must refuse a request whose `Origin` is not your app. Other sites can send forms too.
- **An agent cannot do everything a person can.** It cannot share or delete for good, and it cannot make a brain. Let the person do that in the product.
- **What an app makes belongs to the person it acts for.** They find it in the product at once.
- **Send `revision` with a change.** If somebody changed the same thing since you read it, the change is refused. Read again and decide again.
- **Try again safely.** [How to repeat a request](/reference/api#trying-again-after-a-lost-answer) without doing it twice.

Next: [add a chat](./chat).
