import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { llmsTxt, pageAsText } from "../.vitepress/for-agents.ts";
import { versionOf } from "../.vitepress/sdks.ts";
import { benchmarkTable, summary } from "../scripts/benchmark-table.ts";
import { root } from "../scripts/catalogue.ts";
import { sources } from "./site.ts";

const site = "https://levanify.github.io/agent-kit-docs/";
const dist = join(root, ".vitepress/dist");
const built = (path: string) => readFileSync(join(dist, path), "utf8");

test("llms.txt names every page, and each address has its Markdown", () => {
  const listed = [...built("llms.txt").matchAll(/\]\((.*?)\)/g)].map(([, link = ""]) =>
    link.replace(site, ""),
  );
  const pages = sources.filter((path) => path.includes("/") && !path.endsWith(".table.md"));
  assert.deepEqual(listed.toSorted(), pages);
  for (const path of listed) assert.match(built(path), /^# /m, path);
});
test("a link in the Markdown leads to Markdown that is there", () => {
  const dead: string[] = [];
  for (const [, page = ""] of built("llms.txt").matchAll(/\]\(.*?agent-kit-docs\/(.*?)\)/g)) {
    const text = built(page);
    assert.doesNotMatch(text, /@include|^<<<|<script|<svg|:href/m, page);
    const prose = text.replace(/^ *```[\s\S]*?^ *```/gm, "").replace(/`[^`\n]+`/g, "");
    assert.doesNotMatch(prose, /<[A-Z]/, `${page}: a component needs a label="…" for agents`);
    for (const [, link = ""] of text.matchAll(/\]\((.*?)\)/g))
      if (!/^(https?:|#)/.test(link)) dead.push(`${page}: ${link}`);
      else if (link.startsWith(site)) {
        const file = link.slice(site.length).split("#")[0] ?? "";
        if (file && !existsSync(join(dist, file))) dead.push(`${page}: ${link}`);
      }
  }
  assert.deepEqual(dead, []);
});
test("a page for agents has its versions, its included table and whole addresses", () => {
  const files: Record<string, string> = {
    "a/b.md":
      '---\nx: 1\n---\n# B {#b}\n\n<FitMap label="A map" />\n<!--@include: ./t.md-->[c](./c#d) [e](/e/) [f](/f.png)\n<<< ./x.js',
    "a/x.js": "go();\n",
    "a/t.md": "<!-- by hand -->\nv%tables%\n",
  };
  const text = pageAsText("a/b.md", (path) => files[path] ?? "", "https://x.example/");
  assert.equal(
    text,
    `# B\n\nPicture: A map\nv${versionOf("tables")}\n[c](https://x.example/a/c.md#d) [e](https://x.example/e/index.md) [f](https://x.example/f.png)\n\`\`\`js\ngo();\n\`\`\``,
  );
  const menu = [{ text: "One", items: [{ text: "E", link: "/e/" }] }];
  assert.match(
    llmsTxt(menu, "https://x.example/"),
    /## One\n\n- \[E\]\(https:\/\/x\.example\/e\/index\.md\)/,
  );
});

const result = (better: "higher" | "lower", unit: string) => ({
  question: "Is it good?",
  metrics: { crossings: { unit, better } },
  main: "crossings",
  cases: [
    { group: "easy", values: { crossings: 0.9 } },
    { group: "hard", values: { crossings: 0.2 } },
  ],
});
test("a benchmark shows its mean and its weakest group, in words", () => {
  assert.deepEqual(summary(result("higher", "share")), {
    ...{ all: "55%", better: "higher", weakest: "hard: 20%", cases: 2 },
  });
  assert.equal(
    summary(result("lower", "per 100 arrows")).weakest,
    "easy: 0.9 crossings per 100 arrows",
  );
  assert.throws(
    () => summary({ ...result("lower", "ms"), main: "speed" }),
    /no result for "speed"/,
  );
  const table = benchmarkTable([
    { id: "tables", name: "Tables", result: result("lower", "ms") },
    { id: "crm", name: "CRM", result: result("higher", "share") },
  ]);
  assert.match(table, /more is better[\s\S]*CRM[\s\S]*less is better[\s\S]*Tables/);
});
