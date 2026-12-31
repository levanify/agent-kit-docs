import assert from "node:assert/strict";
import { test } from "node:test";
import { fillVersions, SDKS, versionOf } from "../.vitepress/sdks.ts";
import {
  type Catalogue,
  firstSentence,
  isSealed,
  overview,
  PAGES,
  page,
  readCatalogue,
  versionIn,
} from "../scripts/catalogue.ts";
import { newest } from "../scripts/newest.ts";
import { read, sources } from "./site.ts";

const pages = sources.filter((path) => path.startsWith(PAGES));

test("nobody changed the reference by hand", () => {
  const changed = pages.filter((path) => !isSealed(read(path)));
  assert.deepEqual(changed, [], "Run `pnpm reference` instead.");
});
test("every SDK has its page, for the version in versions.json", () => {
  assert.deepEqual(pages, [...SDKS, "index"].map((id) => `${PAGES}/${id}.md`).sort());
  for (const id of SDKS)
    assert.equal(
      versionIn(read(`${PAGES}/${id}.md`)),
      versionOf(id),
      `${id}: run \`pnpm versions\`.`,
    );
});

const offers: Catalogue = readCatalogue(
  JSON.stringify({
    tools: { edit_base: ["a: b"] },
    endpoints: { "POST /v1/:a{x|y}": ["a: b"] },
    functions: {
      Base: ["a: b"],
      "Base.open": ["a: b"],
      "one makeOne": ["a: b"],
      "two makeTwo": ["a: b"],
    },
    panels: { edit_base: ["a: b"] },
  }),
);
test("a page lists what the catalogue has, and leaves out kinds that have nothing", () => {
  const text = page("tables", "1.2.3", offers, { edit_base: "Changes <b>, 5% | of [it]." });
  assert.match(text, /Version 1\.2\.3: 1 tool, 1 endpoint, 4 functions, 1 panel\./);
  assert.match(text, /begins with `tables_`/);
  // Texts of others stay text: no markup, no new column, no version.
  assert.match(text, /\| `edit_base` \| Changes &#60;b&#62;, 5&#37; &#124; of &#91;it&#93;\. \|/);
  assert.ok(text.includes("- `POST /v1/:a{x|y}`"));
  assert.match(
    text,
    /What the packages export\.\n\n- `Base`\n- `Base\.open`\n\n### `one`\n\n- `makeOne`/,
  );
  assert.match(text, /### `two`\n\n- `makeTwo`/);
  assert.doesNotMatch(text, /## Commands/);
});
test("an SDK without a catalogue still has a page", () => {
  const text = page("sites", "1.2.3", undefined, {});
  assert.match(text, /Version 1\.2\.3 has no list yet/);
  assert.equal(versionIn(text), "1.2.3");
  const all = overview([
    { id: "tables", version: "1.2.3", offers },
    { id: "sites", version: "2.0.0", offers: undefined },
  ]);
  assert.match(all, /\| \[Tables\]\(\.\/tables\) \| 1\.2\.3 \| 1 \| 1 \| 4 \| +\| 1 \|/);
  assert.match(all, /\| \[Sites\]\(\.\/sites\) \| 2\.0\.0 \| no list yet \|/);
});
test("a change of one letter breaks the seal", () => {
  const text = page("tables", "1.2.3", offers, {});
  assert.ok(isSealed(text));
  assert.ok(!isSealed(text.replace("makeOne", "makeOnes")));
  assert.ok(!isSealed("# No seal\n"));
});
test("a catalogue with a kind that nobody knows is refused, so that nothing is left out in silence", () => {
  assert.throws(() => readCatalogue('{"tool": {}}'), /unknown kinds: tool/);
  assert.throws(() => readCatalogue('{"tools": ["a"]}'), /"tools".*no object/);
  assert.throws(() => readCatalogue("[]"), /no object/);
});

test("the latest release is the highest plain number", () => {
  assert.equal(newest(["v0.9.0", "v0.10.0", "v0.10.0-beta.2", "v0.11.0-beta.1", "docs"]), "0.10.0");
  assert.equal(newest(["1.2.3", "v1.2.10"]), "1.2.10");
  assert.equal(newest(["v0.1.0-beta.1"]), undefined);
});
test("a page gets versions from versions.json, and a wrong name is a mistake", () => {
  assert.equal(fillVersions("v%tables% 5% 10%"), `v${versionOf("tables")} 5% 10%`);
  assert.throws(() => fillVersions("%table%"), /no version of "table"/);
});
test("a description is cut after its first sentence", () => {
  assert.equal(firstSentence("Edit a base. Send the revision."), "Edit a base.");
  assert.equal(
    firstSentence("Open a file, e.g. a deck, in Office."),
    "Open a file, e.g. a deck, in Office.",
  );
  assert.equal(firstSentence("Find a base\nMore"), "Find a base");
});
