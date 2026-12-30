/**
 * Writes the latest release of every repository into versions.json, the one place that has them.
 *   pnpm versions           `--released` of `pnpm reference` runs after it
 *   pnpm versions --check   writes nothing, and fails if there is something newer
 * GitHub allows 60 questions an hour without GH_TOKEN.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { IDS, type Id, repositoryOf, versionOf } from "../.vitepress/sdks.ts";
import { root } from "./catalogue.ts";
import { newest } from "./newest.ts";

const token = process.env.GH_TOKEN;
async function latest(id: Id): Promise<string | undefined> {
  const url = `https://api.github.com/repos/levanify/${repositoryOf(id)}/releases?per_page=100`;
  const answer = await fetch(url, token ? { headers: { authorization: `Bearer ${token}` } } : {});
  if (!answer.ok) throw new Error(`${url} answered ${answer.status}.`);
  const releases = (await answer.json()) as { tag_name: string; draft: boolean }[];
  return newest(releases.filter(({ draft }) => !draft).map(({ tag_name }) => tag_name));
}

const check = process.argv.includes("--check");
const found = await Promise.all(IDS.map(async (id) => [id, await latest(id)] as const));
let isBehind = false;
const next = Object.fromEntries(
  found.map(([id, version]) => {
    const now = versionOf(id);
    if (!version) console.log(`${id}: no release with a plain number yet. ${now} stays.`);
    else if (version !== now) console.log(`${id}: ${now} -> ${version}`);
    if (version !== now) isBehind = true;
    return [id, version ?? now];
  }),
);
if (!check) writeFileSync(join(root, "versions.json"), `${JSON.stringify(next, null, 2)}\n`);
else if (isBehind) {
  console.error("versions.json is not what is released. Run `pnpm versions`.");
  process.exitCode = 1;
}
