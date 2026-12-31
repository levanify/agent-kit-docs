/**
 * Starts each product next to this repository for a moment, asks what its tools do, and keeps the first
 * sentence of each answer in reference/sdks/texts.json. Then run `pnpm reference`.
 *   pnpm texts [tables video ...]
 * A product that is not there, not installed or not listed below keeps the texts it had.
 */
import { spawn } from "node:child_process";
import { createHmac, randomBytes } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type Id, nameOf, repositoryOf } from "../.vitepress/sdks.ts";
import { checkout, firstSentence, PAGES, root, type Texts } from "./catalogue.ts";
import { freePort } from "./port.ts";

interface Start {
  /** For Node, in the folder `cwd` of the product. */
  args: readonly string[];
  cwd?: string;
  /** What the key for agents is made with, as in `justMe` of @agent-access/client. CRM has a plain token. */
  project?: string;
  settings(at: { data: string; origin: string; owner: string }): Record<string, string>;
}
const START: Partial<Record<Id, Start>> = {
  tables: {
    args: ["src/main.ts"],
    cwd: "app",
    project: "tables",
    settings: ({ data }) => ({ DATABASE: join(data, "db") }),
  },
  whiteboard: {
    args: ["src/main.ts"],
    cwd: "app",
    project: "whiteboard",
    settings: ({ data }) => ({ DATABASE: join(data, "db") }),
  },
  sites: {
    args: ["--import", "tsx", "src/main.ts"],
    cwd: "targets/node",
    project: "agent-sites",
    settings: ({ data, origin }) => ({ DATA_DIR: data, APP_ORIGIN: origin }),
  },
  brain: {
    args: ["--import", "tsx", "src/cli.ts", "serve"],
    project: "brain",
    settings: ({ data, origin }) => ({ AGENT_BRAIN_HOME: data, AGENT_BRAIN_ORIGIN: origin }),
  },
  memory: {
    args: ["dist/cli.js", "serve"],
    project: "memory",
    settings: ({ data, origin }) => ({ AGENT_MEMORY_HOME: data, AGENT_MEMORY_ORIGIN: origin }),
  },
  kanban: {
    args: ["dist/server.js"],
    project: "kanban",
    settings: ({ data }) => ({ KANBAN_DB: join(data, "db") }),
  },
  crm: {
    args: ["dist/src/server.js"],
    settings: ({ data, origin, owner }) => ({
      ...{ CRM_DB: join(data, "db"), CRM_ORIGIN: origin, CRM_TOKEN: owner },
    }),
  },
  video: {
    args: ["src/main.ts"],
    project: "video",
    settings: ({ data }) => ({ DATABASE: join(data, "db") }),
  },
};

/** Descriptions are written for models and go on for long. The first sentence says what a tool is for. */
interface Listed {
  result?: { tools: { name: string; description?: string }[]; nextCursor?: string };
  error?: { message: string };
}
async function toolsAt(mcp: string, key: string): Promise<Texts> {
  const texts: Texts = {};
  let cursor: string | undefined;
  do {
    const answer = await fetch(mcp, {
      method: "POST",
      headers: {
        authorization: `Bearer ${key}`,
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/list",
        params: cursor ? { cursor } : {},
      }),
    });
    const text = await answer.text();
    if (!answer.ok) throw new Error(`tools/list answered ${answer.status}: ${text.slice(0, 200)}`);
    const { result, error } = JSON.parse(/^data: (.*)$/m.exec(text)?.[1] ?? text) as Listed;
    if (!result) throw new Error(error?.message ?? "tools/list has no result.");
    for (const { name, description } of result.tools)
      if (description) texts[name] = firstSentence(description);
    cursor = result.nextCursor;
  } while (cursor);
  return texts;
}

async function textsOf(id: Id, start: Start): Promise<Texts> {
  const cwd = join(checkout(repositoryOf(id)), start.cwd ?? "");
  const data = mkdtempSync(join(tmpdir(), "agent-kit-docs-"));
  const port = await freePort();
  const origin = `http://localhost:${port}`;
  const owner = randomBytes(24).toString("hex");
  const child = spawn(process.execPath, start.args, {
    cwd,
    env: {
      ...{ PATH: process.env.PATH, HOME: data, OWNER_KEY: owner },
      ...{ PORT: String(port), HOST: "127.0.0.1", ORIGIN: origin },
      ...start.settings({ data, origin, owner }),
    },
    stdio: ["ignore", "ignore", "pipe"],
  });
  let said = "";
  child.stderr.on("data", (part) => {
    said += part;
  });
  const ended = new Promise<never>((_, fail) => {
    child.once("error", fail);
    child.once("exit", (status) => fail(new Error(`It ended with ${status}. ${said.slice(-400)}`)));
  });
  // Reported by whoever waits for it.
  ended.catch(() => {});
  const secret = createHmac("sha256", `agents of ${start.project}:${owner}`);
  const key = start.project ? `me_${secret.update("agent").digest("base64url")}` : owner;
  const answers = async () => {
    for (let tries = 0; ; tries++)
      try {
        await fetch(origin);
        return;
      } catch (error) {
        if (tries > 150) throw error;
        await new Promise((next) => setTimeout(next, 200));
      }
  };
  try {
    await Promise.race([answers(), ended]);
    return await toolsAt(`${origin}/mcp`, key);
  } finally {
    child.removeAllListeners("exit");
    child.kill();
    await new Promise((done) => (child.exitCode === null ? child.once("exit", done) : done(null)));
    rmSync(data, { recursive: true, force: true });
  }
}

if (import.meta.main) {
  const file = join(root, PAGES, "texts.json");
  const texts = JSON.parse(readFileSync(file, "utf8")) as Partial<Record<Id, Texts>>;
  const wanted = process.argv.slice(2);
  const isWanted = (id: Id) => !wanted.length || wanted.includes(id);
  for (const [id, start] of Object.entries(START) as [Id, Start][]) {
    if (!isWanted(id) || !existsSync(checkout(repositoryOf(id)))) continue;
    try {
      const found = await textsOf(id, start);
      // CRM has its own prefix outside Kit. And a tool that is not offered right now keeps its text.
      const own = Object.entries(found).map(([name, text]) => [name.replace(`${id}_`, ""), text]);
      texts[id] = { ...texts[id], ...Object.fromEntries(own) };
      console.log(`${nameOf(id)}: ${Object.keys(found).length} tools`);
    } catch (error) {
      console.error(
        `${nameOf(id)} keeps its texts. ${error instanceof Error ? error.message : error}`,
      );
    }
  }
  writeFileSync(file, `${JSON.stringify(texts, null, 2)}\n`);
}
