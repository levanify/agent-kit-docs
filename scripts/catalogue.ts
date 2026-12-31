/** Reads what an SDK offers, and writes the page about it. */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { type Id, isInKit, nameOf, repositoryOf } from "../.vitepress/sdks.ts";

export const KINDS = ["tools", "endpoints", "functions", "commands", "panels"] as const;
export type Kind = (typeof KINDS)[number];
/** The names of everything, by kind. Which tests prove each stays in the repository of the SDK. */
export type Catalogue = Record<Kind, string[]>;
/** What an entry does, in a sentence, by its name. */
export type Texts = Record<string, string>;

export const root = resolve(import.meta.dirname, "..");
export const PAGES = "reference/sdks";
/** The checkouts of the SDKs are next to this one. */
export const checkout = (repository: string): string => resolve(root, "..", repository);

export function readCatalogue(text: string): Catalogue {
  const given: unknown = JSON.parse(text);
  if (typeof given !== "object" || given === null || Array.isArray(given))
    throw new Error("catalogue.json is no object.");
  const strange = Object.keys(given).filter((kind) => !KINDS.some((known) => known === kind));
  if (strange.length) throw new Error(`catalogue.json has unknown kinds: ${strange.join(", ")}.`);
  const names = (kind: Kind): string[] => {
    const entries = (given as Partial<Record<Kind, unknown>>)[kind] ?? {};
    if (typeof entries !== "object" || entries === null || Array.isArray(entries))
      throw new Error(`"${kind}" of catalogue.json is no object.`);
    return Object.keys(entries);
  };
  return {
    tools: names("tools"),
    endpoints: names("endpoints"),
    functions: names("functions"),
    commands: names("commands"),
    panels: names("panels"),
  };
}

/** Undefined if that version has none. */
export async function catalogueOf(
  id: Id,
  version: string,
  released: boolean,
): Promise<Catalogue | undefined> {
  const repository = repositoryOf(id);
  if (!released && existsSync(checkout(repository))) {
    const file = join(checkout(repository), "catalogue.json");
    return existsSync(file) ? readCatalogue(readFileSync(file, "utf8")) : undefined;
  }
  const url = `https://raw.githubusercontent.com/levanify/${repository}/v${version}/catalogue.json`;
  const answer = await fetch(url);
  if (answer.status === 404) return undefined;
  if (!answer.ok) throw new Error(`${url} answered ${answer.status}.`);
  return readCatalogue(await answer.text());
}

export function firstSentence(text: string): string {
  const [sentence = text] = text.trim().split(/(?<=[.!?])\s+(?=[A-Z])|\n/, 1);
  return sentence;
}

const sealOf = (text: string) => createHash("sha256").update(text).digest("hex").slice(0, 16);
const NOTE = "Written by `pnpm reference`. A check fails if it is changed by hand. Seal:";
const seal = (body: string) =>
  `---\neditLink: false\n---\n\n<!-- ${NOTE} ${sealOf(body)} -->\n\n${body}`;
/** Whether a page still is what the script wrote. */
export function isSealed(page: string): boolean {
  const [, given, body] = /Seal: ([0-9a-f]{16}) -->\n\n([\s\S]*)$/.exec(page) ?? [];
  return given !== undefined && body !== undefined && given === sealOf(body);
}

/** Texts come from other repositories, so nothing in them may become markup, or a version. */
const plain = (text: string) =>
  text.replace(/[&<>|*_`[\]{}\\%]/g, (sign) => `&#${sign.charCodeAt(0)};`).replace(/\s+/g, " ");
const code = (name: string) => `\`${name.replaceAll("`", "'")}\``;

function table(names: readonly string[], texts: Texts): string {
  if (!names.some((name) => texts[name])) return names.map((name) => `- ${code(name)}\n`).join("");
  const rows = names.map(
    (name) => `| ${code(name).replaceAll("|", "\\|")} | ${plain(texts[name] ?? "")} |\n`,
  );
  return `| | |\n| --- | --- |\n${rows.join("")}`;
}
/** `agent-tables-sdk createTables` is `createTables` of the package `agent-tables-sdk`. Some have no package. */
function functions(names: readonly string[], texts: Texts): string {
  const packages = Map.groupBy(names, (name) => name.slice(0, Math.max(0, name.lastIndexOf(" "))));
  return [...packages]
    .map(([from, members]) => {
      const short = (name: string) => name.slice(name.lastIndexOf(" ") + 1);
      const own = Object.fromEntries(members.map((name) => [short(name), texts[name] ?? ""]));
      return `${from ? `### ${code(from)}\n\n` : ""}${table(members.map(short), own)}`;
    })
    .join("\n");
}

const TITLES: Record<Kind, string> = {
  tools: "Tools for agents",
  endpoints: "HTTP endpoints",
  functions: "Functions",
  commands: "Commands",
  panels: "Panels",
};
export const about = (id: Id) => (id === "kit" ? "/integrate/kit" : `/sdks/${id}`);
const count = (number: number, one: string) => `${number} ${one}${number === 1 ? "" : "s"}`;

/** An SDK without a list gets a page too, so that links to it work. */
export function page(id: Id, version: string, offers: Catalogue | undefined, texts: Texts): string {
  const name = nameOf(id);
  if (!offers)
    return seal(`# ${name}: everything it offers

Version ${version} has no list yet. [Its repository](https://github.com/levanify/${repositoryOf(id)}) says what it offers. [About ${name}](${about(id)})
`);
  const intro: Record<Kind, string> = {
    tools: isInKit(id)
      ? `Agents call these over MCP. Through Agent Kit each name begins with \`${id}_\`.`
      : "Agents call these over MCP.",
    endpoints: "What the server answers: your own code, its own pages, and signing in.",
    functions: "What the packages export.",
    commands: "What you can run in a terminal.",
    panels: "What a chat app can show beside the conversation, and what works in it.",
  };
  const sections = KINDS.filter((kind) => offers[kind].length).map((kind) => {
    const names = offers[kind];
    const list =
      kind === "functions" ? functions(names, texts) : table(names, kind === "panels" ? {} : texts);
    return `## ${TITLES[kind]}\n\n${intro[kind]}\n\n${list}`;
  });
  const proof = `https://github.com/levanify/${repositoryOf(id)}/blob/main/catalogue.json`;
  const top = `# ${name}: everything it offers

Version ${version}: ${summary(offers)}. [About ${name}](${about(id)})

Each entry has a test that uses it. [catalogue.json](${proof}) names them.
`;
  return seal([top, ...sections].join("\n"));
}
const summary = (offers: Catalogue) =>
  KINDS.filter((kind) => offers[kind].length)
    .map((kind) => count(offers[kind].length, kind.slice(0, -1)))
    .join(", ") || "nothing yet";

export interface Listed {
  id: Id;
  version: string;
  offers: Catalogue | undefined;
}
export function overview(all: readonly Listed[]): string {
  const rows = all.map(({ id, version, offers }) => {
    const numbers = offers
      ? KINDS.map((kind) => offers[kind].length || "").join(" | ")
      : "no list yet | | | | ";
    return `| [${nameOf(id)}](./${id}) | ${version} | ${numbers} |\n`;
  });
  return seal(`# Everything in every SDK

Each SDK keeps a list of all that others can use, with the tests that prove it. These pages come from those lists.

| SDK | Version | Tools | Endpoints | Functions | Commands | Panels |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
${rows.join("")}`);
}
/** The version that a page was written for. */
export const versionIn = (text: string): string | undefined => /^Version ([\d.]+)/m.exec(text)?.[1];
