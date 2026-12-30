import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { checkout, root } from "../scripts/catalogue.ts";
import { hasNeighbour, headings, read, sources } from "./site.ts";

const dist = join(root, ".vitepress/dist");
const base = "/agent-kit-docs/";
const site = new URL(`https://levanify.github.io${base}`);

/** The file that GitHub Pages answers with, or undefined. */
function fileAt(path: string): string | undefined {
  const wanted = join(dist, decodeURIComponent(path));
  return [wanted, `${wanted}.html`, join(wanted, "index.html")].find(
    (file) => existsSync(file) && statSync(file).isFile(),
  );
}
const idsOf = (html: string) =>
  new Set([...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map(([, id]) => id));

test("every link inside the site leads somewhere", () => {
  assert.ok(existsSync(dist), "Build the site first: pnpm build");
  const pages = globSync("**/*.html", { cwd: dist });
  assert.ok(pages.length > 40, `Only ${pages.length} pages were built.`);
  const dead: string[] = [];
  for (const page of pages) {
    const html = readFileSync(join(dist, page), "utf8");
    // Older pages say `../integrate/managed`, others `/agent-kit-docs/integrate/kit`.
    const here = new URL(page.replace(/(^|\/)index\.html$/, "$1"), site);
    const links = html.matchAll(/\s(?:href|src|poster)="([^"]*)"|content="0; url=([^"]*)"/g);
    for (const [, link = "", moved = link] of links) {
      if (/^(data|mailto|javascript):/.test(moved)) continue;
      const to = new URL(moved.replaceAll("&amp;", "&"), here);
      if (to.origin !== site.origin) continue;
      const file = to.pathname.startsWith(base)
        ? fileAt(to.pathname.slice(base.length))
        : undefined;
      if (!file) dead.push(`${page}: ${moved}`);
      else if (to.hash && file.endsWith(".html")) {
        const id = decodeURIComponent(to.hash.slice(1));
        if (!idsOf(readFileSync(file, "utf8")).has(id))
          dead.push(`${page}: ${moved} (no such part)`);
      }
    }
  }
  assert.deepEqual(dead, []);
});

const others =
  /https:\/\/(?:github|raw\.githubusercontent)\.com\/levanify\/([\w-]+?)(?:\.git)?(?:\/(?:(?:blob|tree)\/)?main\/([\w./-]*[\w-]))?(?:#([\w-]+))?(?=[\s)"'`\]]|$)/gm;
/** Only the ones next to this repository can be asked. At night `pnpm links` asks GitHub for all. */
test("every link to a file of another repository leads to a file, and to a heading that is there", () => {
  const dead: string[] = [];
  const pages = [...sources, ".vitepress/theme/Home.vue"];
  for (const page of pages) {
    for (const [link, repository = "", path = "README.md", heading] of read(page).matchAll(
      others,
    )) {
      const own = repository === "agent-kit-docs";
      if (!own && !hasNeighbour(repository)) continue;
      const file = join(own ? root : checkout(repository), path);
      if (!existsSync(file)) dead.push(`${page}: ${link} (no such file)`);
      else if (heading && !headings(readFileSync(file, "utf8")).has(heading))
        dead.push(`${page}: ${link} (no such heading)`);
    }
  }
  assert.deepEqual(dead, []);
});

test("headings get the addresses that GitHub gives them", () => {
  const markdown =
    "# A `b` & c\n```sh\n# no heading\n```\n## [From 0.2](x) to 0.3\n## Again\n## Again\n";
  assert.deepEqual([...headings(markdown)], ["a-b--c", "from-02-to-03", "again", "again-1"]);
});
