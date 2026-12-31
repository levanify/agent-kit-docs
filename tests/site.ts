/** What several tests need to know about the files of this repository and of its neighbours. */
import { existsSync, globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { checkout, PAGES, root } from "../scripts/catalogue.ts";

export const read = (path: string): string => readFileSync(join(root, path), "utf8");

/** The pages of the site and the texts for agents, as they are written. Those of 2026 stay as they are. */
export const sources = globSync(
  ["*.md", "{start,integrate,sdks,reference,project}/**/*.md", "public/llms.txt"],
  { cwd: root },
).sort();
/** What `pnpm reference` wrote says what others wrote. */
export const written = sources.filter((path) => !path.startsWith(PAGES));

export const hasNeighbour = (repository: string): boolean => existsSync(checkout(repository));

/** The addresses that GitHub gives the headings of a Markdown file. */
export function headings(markdown: string): Set<string> {
  const found = new Set<string>();
  for (const [, heading = ""] of markdown
    .replace(/^```[\s\S]*?^```/gm, "")
    .matchAll(/^#+ (.+)$/gm)) {
    const slug = heading
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/\s/g, "-");
    let unique = slug;
    for (let again = 1; found.has(unique); again++) unique = `${slug}-${again}`;
    found.add(unique);
  }
  return found;
}
