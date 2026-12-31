/** The site as text for agents: every page as Markdown beside its HTML, and llms.txt with a list of them. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fillVersions } from "./sdks.ts";

export interface MenuItem {
  text?: string;
  link?: string;
  items?: MenuItem[];
}

const fileOf = (link: string): string => `${link.replace(/^\//, "").replace(/\/$/, "/index")}.md`;

/** A page as an agent reads it: with its versions and tables, without markup, and with whole addresses. */
export function pageAsText(path: string, read: (path: string) => string, site: string): string {
  const beside = (file: string) => read(posix.join(posix.dirname(path), file));
  const included = read(path)
    .replace(/<!--@include: (\S+)-->/g, (_, file: string) => beside(file))
    .replace(
      /^<<< (\S+\.(\w+))$/gm,
      (_, file: string, kind: string) => `\`\`\`${kind}\n${beside(file).trimEnd()}\n\`\`\``,
    );
  return fillVersions(included)
    .replace(/^---\n[\s\S]*?\n---\n+/, "")
    .replace(/<script setup[\s\S]*?<\/script>\n*/g, "")
    .replace(/<[A-Z]\w* label="([^"]*)" \/>/g, "Picture: $1")
    .replace(/<!--[\s\S]*?-->\n*/g, "")
    .replace(/<a :href="withBase\('([^']+)'\)"[^>]*>(.*?)<\/a>/g, "[$2]($1)")
    .replace(/^(#+ .*?) \{#[\w-]+\}$/gm, "$1")
    .replace(/\]\((\.{0,2}\/[^)\s]*)\)/g, (_, link: string) => {
      const [to = "", part] = link.split("#");
      const whole = to.startsWith("/") ? to : posix.join("/", posix.dirname(path), to);
      // The front page has a film and links, and no text of its own.
      const file = whole === "/" || /\.\w+$/.test(whole) ? whole.slice(1) : fileOf(whole);
      return `](${site}${file}${part ? `#${part}` : ""})`;
    });
}

const pagesOf = (items: MenuItem[]): MenuItem[] =>
  items.flatMap((item) => [...(item.link ? [item] : []), ...pagesOf(item.items ?? [])]);

/** The menu of the site as a list with addresses, so that no page can be missing in it. */
export function llmsTxt(menu: MenuItem[], site: string): string {
  const parts = menu.map(({ text, items = [] }) => {
    const lines = pagesOf(items).map(
      (page) => `- [${page.text}](${site}${fileOf(page.link ?? "")})`,
    );
    return `## ${text}\n\n${lines.join("\n")}\n`;
  });
  return `# Agent Kit

> Open-source workspace products that people and AI agents use together on your own servers, with single sign-in and one MCP address. Your work stays yours, and any assistant can pick up where another left off.

To set up Agent Kit for someone, follow this guide from top to bottom: https://raw.githubusercontent.com/levanify/agent-kit-demo-app/main/SETUP.md

To modify a product, read AGENTS.md in its repository first. To build a new one, start from https://github.com/levanify/agent-kit-new-template.

Every page on this site is also available as Markdown—just append .md to its URL. Here is the full list:

${parts.join("\n")}`;
}

export function writeForAgents(menu: MenuItem[], from: string, to: string, site: string): void {
  const read = (path: string) => readFileSync(join(from, path), "utf8");
  for (const { link = "" } of pagesOf(menu)) {
    const file = join(to, fileOf(link));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, pageAsText(fileOf(link), read, site));
  }
  writeFileSync(join(to, "llms.txt"), llmsTxt(menu, site));
}
