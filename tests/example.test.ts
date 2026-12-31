import assert from "node:assert/strict";
import { type ChildProcess, spawn } from "node:child_process";
import { once } from "node:events";
import { createServer, type IncomingMessage, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";
import type { People } from "@agent-access/client";
import { NotAllowed, productsFor, signedIn } from "../examples/app/products.js";
import { root } from "../scripts/catalogue.ts";
import { freePort } from "../scripts/port.ts";

describe("products.js, which readers copy", () => {
  let server: Server;
  let origin = "";
  let answer = { status: 200, body: "" };
  const requests: { method: string; url: string; pass: string | undefined; body: string }[] = [];
  before(async () => {
    server = createServer(async (request: IncomingMessage, response) => {
      const body = Buffer.concat(await request.toArray()).toString();
      const { method = "", url = "", headers } = request;
      requests.push({ method, url, pass: headers.authorization, body });
      response.writeHead(answer.status).end(answer.body);
    }).listen(0, "127.0.0.1");
    await once(server, "listening");
    origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  after(() => server.close());

  /** Mia allowed Tables and nothing else. */
  const products = () => {
    const resource = `${origin}/mcp`;
    const passes: Partial<People["passes"]> = {
      reachable: async () => [
        { name: "Tables", resource, scopes: ["read"], allowed: null },
        { name: "Sites", resource: `${origin}/sites`, scopes: ["read"], allowed: null },
        { name: "Kanban", resource, scopes: ["read"], allowed: null },
      ],
      get: async (_person: string, wanted: string) =>
        wanted === resource ? ({ token: "pass_mia" } as never) : null,
    };
    return productsFor({ passes } as People, "mia");
  };

  test("http sends the pass of the person and gives back what the product said", async () => {
    answer = { status: 200, body: '{"base":"a_1"}' };
    assert.deepEqual(await products().http("tables", "/bases", { title: "Orders" }), {
      base: "a_1",
    });
    assert.deepEqual(requests.at(-1), {
      ...{ method: "POST", url: "/v1/bases", pass: "Bearer pass_mia" },
      body: '{"title":"Orders"}',
    });
    await products().http("tables", "/bases");
    assert.equal(requests.at(-1)?.method, "GET");
    await products().http("kanban", "/projects");
    assert.equal(requests.at(-1)?.url, "/api/projects");
  });
  const result = { jsonrpc: "2.0", id: 1, result: { structuredContent: { slug: "launch" } } };
  for (const [name, body] of [
    ["JSON", JSON.stringify(result)],
    ["an event", `event: message\ndata: ${JSON.stringify(result)}\n\n`],
  ] as const)
    test(`tool reads an answer in ${name}`, async () => {
      answer = { status: 200, body };
      const site = await products().tool("tables", "create_site", { name: "Launch" });
      assert.deepEqual(site, { slug: "launch" });
      const { params } = JSON.parse(requests.at(-1)?.body ?? "");
      assert.deepEqual(params, { name: "create_site", arguments: { name: "Launch" } });
    });
  test("a refusal of a tool is an error with its message", async () => {
    const refused = { isError: true, content: [{ type: "text", text: "Read it again." }] };
    answer = { status: 200, body: JSON.stringify({ result: refused }) };
    await assert.rejects(products().tool("tables", "edit_base", {}), /edit_base: Read it again\./);
  });
  test("a refusal over HTTP is an error with the status", async () => {
    answer = { status: 409, body: "Somebody changed it." };
    await assert.rejects(products().http("tables", "/bases"), /tables answered 409: Somebody/);
  });
  test("a product that the person did not allow says which address to ask for", async () => {
    await assert.rejects(products().http("sites", "/x"), (error) => {
      assert.ok(error instanceof NotAllowed);
      assert.equal(error.resource, `${origin}/sites`);
      return true;
    });
    await assert.rejects(products().http("office", "/x"), /office is not connected/);
  });
});

test("a link through the sign-in comes back to the very place", () => {
  const link = new URL(signedIn("http://localhost:4500/x?view=a&b=c#a_9b88"));
  assert.equal(link.origin + link.pathname, "http://localhost:4500/access/signin");
  assert.equal(link.searchParams.get("return"), "/x?view=a&b=c#a_9b88");
});

describe("server.js, a whole app", () => {
  let app: ChildProcess;
  let origin = "";
  before(async () => {
    origin = `http://localhost:${await freePort()}`;
    app = spawn(process.execPath, [join(root, "examples/app/server.js")], {
      env: {
        PATH: process.env.PATH,
        ORIGIN: origin,
        OWNER_KEY: "a-key-that-is-long-enough-for-this",
      },
      stdio: ["ignore", "ignore", "inherit"],
    });
    for (;;) {
      if (app.exitCode !== null) throw new Error("The example stopped.");
      if (await fetch(origin).catch(() => undefined)) return;
      await new Promise((done) => setTimeout(done, 25));
    }
  });
  after(() => app.kill());
  const send = (path: string, options: RequestInit = {}) =>
    fetch(new URL(path, origin), { redirect: "manual", ...options });
  const signIn = async () => {
    const response = await send("/access/signin", {
      method: "POST",
      headers: { origin },
      body: new URLSearchParams({ key: "a-key-that-is-long-enough-for-this", return: "/" }),
    });
    return response.headers.get("set-cookie")?.split(";")[0] ?? "";
  };

  test("everybody can open the first page, and only who is signed in gets the button", async () => {
    assert.match(await (await send("/")).text(), /href="\/access\/signin"/);
    const page = await (await send("/", { headers: { cookie: await signIn() } })).text();
    assert.match(page, /Make a table of the orders/);
    assert.doesNotMatch(page, /Press the button again/);
    const back = await send("/?allowed", { headers: { cookie: await signIn() } });
    assert.match(await back.text(), /Press the button again/);
  });
  test("the button sends somebody who is not signed in to sign in", async () => {
    const response = await send("/table", { method: "POST", headers: { origin } });
    assert.match(response.headers.get("location") ?? "", /\/access\/signin/);
  });
  test("a form on another site cannot press the button", async () => {
    const cookie = await signIn();
    for (const from of ["https://evil.example", undefined]) {
      const headers = { cookie, ...(from && { origin: from }) };
      assert.equal((await send("/table", { method: "POST", headers })).status, 403);
    }
  });
});
