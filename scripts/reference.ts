/**
 * Writes a page for each SDK from its catalogue.json, and an overview of all.
 *   pnpm reference              from the checkouts next to this one, or GitHub where there is none
 *   pnpm reference --released   from GitHub, at the versions in versions.json
 *   pnpm reference --check      writes nothing, and fails if a page would change
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { type Id, nameOf, SDKS, versionOf } from "../.vitepress/sdks.ts";
import { catalogueOf, type Listed, overview, PAGES, page, root, type Texts } from "./catalogue.ts";

const released = process.argv.includes("--released");
const check = process.argv.includes("--check");
const texts = JSON.parse(readFileSync(join(root, PAGES, "texts.json"), "utf8")) as Partial<
  Record<Id, Texts>
>;

const found: Listed[] = [];
for (const id of SDKS) {
  const version = versionOf(id);
  const offers = await catalogueOf(id, version, released);
  found.push({ id, version, offers });
  if (!offers) console.log(`${nameOf(id)} ${version} has no catalogue.json yet.`);
}
const pages = new Map([["index.md", overview(found)]]);
for (const { id, version, offers } of found)
  pages.set(`${id}.md`, page(id, version, offers, texts[id] ?? {}));

const folder = join(root, PAGES);
mkdirSync(folder, { recursive: true });
const changed: string[] = [];
for (const file of readdirSync(folder).filter((name) => name.endsWith(".md") && !pages.has(name))) {
  changed.push(file);
  if (!check) rmSync(join(folder, file));
}
for (const [file, text] of pages) {
  const path = join(folder, file);
  if (existsSync(path) && readFileSync(path, "utf8") === text) continue;
  changed.push(file);
  if (!check) writeFileSync(path, text);
}
console.log(changed.length ? `Changed: ${changed.join(", ")}` : "Nothing changed.");
if (check && changed.length) {
  console.error("The reference is behind. Run `pnpm versions`, and commit what it writes.");
  process.exitCode = 1;
}
