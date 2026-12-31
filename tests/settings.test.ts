import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { nameOf, repositoryOf, SDKS } from "../.vitepress/sdks.ts";
import { checkout } from "../scripts/catalogue.ts";
import { hasNeighbour, read } from "./site.ts";

const rows = read("reference/settings.md")
  .split("\n")
  .flatMap((line) => {
    const id = SDKS.find((one) => line.startsWith(`| ${nameOf(one).replace("Agent ", "")} |`));
    return id
      ? [{ id, settings: [...line.matchAll(/`([A-Z][A-Z_]+)`/g)].map(([, name]) => name) }]
      : [];
  });

test("the page of settings has every SDK once", () => {
  assert.deepEqual(rows.map(({ id }) => id).sort(), [...SDKS].sort());
});
/** Only the ones next to this repository can be asked. */
test("every setting on that page is one that the product reads", () => {
  const unknown = rows
    .filter(({ id }) => hasNeighbour(repositoryOf(id)))
    .flatMap(({ id, settings }) =>
      settings.filter((name = "") => {
        const folder = checkout(repositoryOf(id));
        return spawnSync("git", ["-C", folder, "grep", "-qwF", name]).status !== 0;
      }),
    );
  assert.deepEqual(unknown, []);
});
