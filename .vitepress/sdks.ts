/** Every repository that the site writes about. Its version is in versions.json, and nowhere else. */
import versions from "../versions.json" with { type: "json" };

export type Id = keyof typeof versions;
export const IDS = Object.keys(versions) as Id[];
/** All of them have a page of what they offer. The demo is an app. */
export const SDKS = IDS.filter((id) => id !== "demo");
export const versionOf = (id: Id): string => versions[id];

const NAMES: Record<Id, string> = {
  kit: "Agent Kit",
  access: "Access",
  harness: "Harness",
  brain: "Brain",
  memory: "Memory",
  tables: "Tables",
  office: "Office",
  whiteboard: "Whiteboard",
  sites: "Sites",
  kanban: "Kanban",
  crm: "CRM",
  video: "Video",
  "doc-parser": "Doc Parser",
  mail: "Mail",
  demo: "Demo",
};
export const nameOf = (id: Id): string => NAMES[id];

export const repositoryOf = (id: Id): string =>
  id === "kit" ? "agent-kit" : id === "demo" ? "agent-kit-demo-app" : `agent-${id}-sdk`;

/** Kit puts this in front of the names of their tools. */
export const isInKit = (id: Id): boolean =>
  !["kit", "access", "harness", "doc-parser", "mail", "demo"].includes(id);

/** `%tables%` in a page is the version of Tables, also in a code block. */
export function fillVersions(text: string): string {
  return text.replace(/%([a-z-]+)%/g, (_, id: string) => {
    if (!Object.hasOwn(versions, id))
      throw new Error(`There is no version of "${id}". versions.json has ${IDS.join(", ")}.`);
    return versions[id as Id];
  });
}
