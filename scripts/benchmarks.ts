/**
 * Writes the table of benchmarks from the results that each release keeps in evals/baselines.
 *   node scripts/benchmarks.ts           from GitHub, at the versions in versions.json
 *   node scripts/benchmarks.ts --check   writes nothing, and fails if the table would change
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { type Id, nameOf, repositoryOf, versionOf } from "../.vitepress/sdks.ts";
import { type Benchmark, benchmarkTable, TABLE } from "./benchmark-table.ts";
import { root } from "./catalogue.ts";

/** The file of each one. Office, Access and Doc Parser have none yet, and the page says why. */
const RESULTS: Partial<Record<Id, string>> = {
  kit: "tools.agent-kit",
  harness: "switch.agent-harness-sdk",
  brain: "firm.agent-brain-sdk",
  memory: "evidence.agent-memory-sdk",
  tables: "jobs.agent-tables-sdk",
  whiteboard: "layout.agent-whiteboard-sdk",
  sites: "changes.agent-sites-sdk",
  kanban: "reading.agent-kanban-sdk",
  crm: "find.agent-crm-sdk",
  video: "edits.agent-video-sdk",
  mail: "arrival.agent-mail-sdk",
};

const rows = await Promise.all(
  (Object.entries(RESULTS) as [Id, string][]).map(async ([id, file]) => {
    const at = `levanify/${repositoryOf(id)}/v${versionOf(id)}/evals/baselines/${file}.json`;
    const answer = await fetch(`https://raw.githubusercontent.com/${at}`);
    if (!answer.ok) throw new Error(`${at} answered ${answer.status}.`);
    return { id, name: nameOf(id), result: (await answer.json()) as Benchmark };
  }),
);
const text = benchmarkTable(rows);
const path = join(root, TABLE);
if (existsSync(path) && readFileSync(path, "utf8") === text) console.log("Nothing changed.");
else if (process.argv.includes("--check")) {
  console.error("The benchmarks are behind. Run `pnpm versions`, and commit what it writes.");
  process.exitCode = 1;
} else {
  writeFileSync(path, text);
  console.log(`Changed: ${TABLE}`);
}
