import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fillVersions } from "../.vitepress/sdks.ts";
import { root } from "../scripts/catalogue.ts";
import { read, written } from "./site.ts";

interface Sample {
  page: string;
  language: string;
  code: string;
}
const samples: Sample[] = written.flatMap((page) =>
  [...read(page).matchAll(/^```(\w+)[^\n]*\n([\s\S]*?)^```$/gm)].map(
    ([, language = "", code = ""]) => ({
      page,
      language,
      code: fillVersions(code),
    }),
  ),
);
const of = (...languages: string[]) =>
  samples.filter(({ language }) => languages.includes(language));

/** The samples of one page belong together: a later one uses what an earlier one made. */
test("the samples in TypeScript compile against the packages that readers get", () => {
  const folder = join(root, ".samples");
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder);
  copyFileSync(join(root, "examples/app/products.js"), join(folder, "products.js"));
  const pages = Map.groupBy(of("ts", "tsx", "js"), ({ page }) => page);
  assert.ok(pages.size > 0);
  for (const [page, parts] of pages)
    writeFileSync(
      join(folder, `${page.replaceAll("/", "-")}.ts`),
      `${parts.map(({ code }) => code).join("\n")}\nexport {};\n`,
    );
  const config = {
    extends: "../tsconfig.json",
    compilerOptions: { noUnusedLocals: false },
    include: ["*.ts"],
  };
  writeFileSync(join(folder, "tsconfig.json"), JSON.stringify(config));
  const { stdout } = spawnSync(join(root, "node_modules/.bin/tsc"), ["-p", folder], {
    encoding: "utf8",
  });
  assert.equal(stdout, "");
});

test("the samples in JSON can be read", () => {
  for (const { page, code } of of("json"))
    assert.doesNotThrow(() => JSON.parse(code), `${page}: ${code}`);
});

test("the samples for a terminal have no mistake in their syntax", () => {
  assert.ok(of("sh").length > 10);
  for (const { page, code } of of("sh"))
    assert.doesNotThrow(
      () => execFileSync("bash", ["-n"], { input: code, stdio: ["pipe", "ignore", "pipe"] }),
      `${page}: ${code}`,
    );
});

test("every sample is in a language that is checked, or plain text", () => {
  const unknown = samples.filter(
    ({ language }) => !["ts", "tsx", "js", "json", "sh", "txt"].includes(language),
  );
  assert.deepEqual(unknown, []);
});
