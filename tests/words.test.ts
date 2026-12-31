import assert from "node:assert/strict";
import { test } from "node:test";
import { read, written } from "./site.ts";

interface Gone {
  word: RegExp;
  why: string;
  /** Pages that tell somebody how to get away from it. */
  except?: readonly string[];
}
const GONE: readonly Gone[] = [
  {
    word: /\bKIT_POLICY\b/,
    why: "Agent Access keeps the permits. See integrate/kit.md.",
    except: ["project/releases.md"],
  },
  {
    word: /\b(?!KIT_MCP\b)[A-Z_]+_MCP\b/,
    why: "Kit asks Agent Access where a product is. Only KIT_MCP of Harness is left.",
  },
  { word: /\bKIT_(SITES_PUBLISH|TIMELINE|OUTCOME)/, why: "Kit has no such setting any more." },
  { word: /\bKANBAN_MANAGED\b/, why: "Kanban works in Kit without a setting." },
  {
    word: /\bCRM_ACCESS_ORGANIZATION\b|\/kit\/mcp\b/,
    why: "CRM takes organizations from Agent Access, and has one address: /mcp.",
  },
  { word: /docs\/managed\.md/, why: "It is gone. Link to docs/installation.md of agent-kit." },
  { word: /\bbeta\b/i, why: "Releases have plain numbers." },
  { word: /\bcorepack\b/i, why: "Node 26 does not have it: npm install --global pnpm@10.11.1" },
  { word: /\bNode(\.js)? (1\d|2[0-5])\b/, why: "Everything needs Node 26." },
  {
    word: /levanify\/[\w-]+\/(releases\/tag|releases\/download|blob|tree)\/v\d|--branch v\d|-\d+\.\d+\.\d+\.tgz|\[v\d+\.\d+\.\d+\]/,
    why: "Write %tables% for the version of Tables, so that `pnpm versions` changes it.",
  },
  {
    word: /\b(six|seven|eight|nine|ten|eleven|twelve|thirteen)\b[\w -]{0,20}\b(SDKs|products)\b/i,
    why: "The next product makes the number wrong.",
  },
  {
    word: /repository access|authorized to clone/i,
    why: "All repositories are public, also the one of CRM.",
  },
];

const files = [
  ...written,
  ".vitepress/config.ts",
  ".vitepress/theme/Home.vue",
  "examples/app/products.js",
  "examples/app/server.js",
];
test("no page names something that is gone", () => {
  const found = files.flatMap((path) =>
    read(path)
      .split("\n")
      .flatMap((line, at) =>
        GONE.filter(({ word, except }) => !except?.includes(path) && word.test(line)).map(
          ({ word, why }) => `${path}:${at + 1}: "${word.exec(line)?.[0]}". ${why}`,
        ),
      ),
  );
  assert.deepEqual(found, []);
});

test("pages that lead to the old plans say that they are history", () => {
  const leading = files.filter((path) => read(path).includes("/plan/"));
  assert.deepEqual(leading, ["project/history.md"]);
  assert.match(read("project/history.md"), /before 30 December 2026/);
});
