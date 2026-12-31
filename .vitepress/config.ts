import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { defineConfig } from "vitepress";
import { writeForAgents } from "./for-agents.ts";
import { fillVersions, type Id, nameOf, SDKS } from "./sdks.ts";

/** Pages that are gone, and where their readers go now. Pages of 2026 and other sites link to them. */
const MOVED = {
  "integrate/architecture": "integrate/how-it-fits",
  "integrate/implementation": "project/history",
  "integrate/managed": "integrate/kit",
  "reference/tools": "reference/sdks/",
};
const sdk = (id: Id) => ({ text: nameOf(id), link: `/sdks/${id}` });
/** The address on GitHub Pages is https://<owner>.github.io/<repository>/. */
const base = process.env.DOCS_BASE ?? "/agent-kit-docs/";
const MENU = [
  {
    text: "Get started",
    items: [
      { text: "Set it up with your agent", link: "/start/set-up" },
      { text: "What you need", link: "/start/requirements" },
      { text: "Run the demo", link: "/start/quick-start" },
      { text: "Tour of the demo", link: "/start/tour" },
      { text: "Choose your products", link: "/start/choose" },
    ],
  },
  {
    text: "Integrate",
    items: [
      { text: "How it fits together", link: "/integrate/how-it-fits" },
      { text: "1. One sign-in for all", link: "/integrate/sign-in" },
      { text: "2. One address for agents", link: "/integrate/kit" },
      { text: "3. Work in products from your app", link: "/integrate/your-app" },
      { text: "4. Add a chat", link: "/integrate/chat" },
      { text: "5. Show products in your app", link: "/integrate/embed" },
      { text: "Make a product of your own", link: "/integrate/your-product" },
      { text: "One product alone", link: "/integrate/agents" },
      { text: "Put it on a server", link: "/integrate/deploy" },
      { text: "Roll it out to a team", link: "/integrate/roll-out" },
      { text: "When something goes wrong", link: "/integrate/troubleshooting" },
    ],
  },
  {
    text: "SDKs",
    items: [
      { text: "At a glance", link: "/sdks/" },
      // Kit is on the page "One address for agents".
      ...SDKS.filter((id) => id !== "kit").map(sdk),
    ],
  },
  {
    text: "Reference",
    items: [
      { text: "Settings and ports", link: "/reference/settings" },
      { text: "HTTP and MCP in short", link: "/reference/api" },
      { text: "Words we use", link: "/reference/words" },
      {
        text: "Everything in every SDK",
        link: "/reference/sdks/",
        collapsed: true,
        items: SDKS.map((id) => ({ text: nameOf(id), link: `/reference/sdks/${id}` })),
      },
    ],
  },
  {
    text: "Project",
    items: [
      { text: "Releases and upgrades", link: "/project/releases" },
      { text: "Known issues", link: "/project/issues-and-ideas" },
      { text: "How it is checked", link: "/project/checks" },
      { text: "Benchmarks", link: "/project/benchmarks" },
      { text: "Work on it with an agent", link: "/project/work-on-it" },
      { text: "Older plans", link: "/project/history" },
    ],
  },
];

export default defineConfig({
  title: "Agent Kit",
  description:
    "Product SDKs and infrastructure for apps that people and AI agents work in together.",
  base,
  srcExclude: ["README.md", "AGENTS.md", "CLAUDE.md", "**/*.table.md"],
  markdown: {
    // Before anything else, so that versions are filled in code and in the search too.
    config: (md) => {
      md.core.ruler.before("normalize", "versions", (state) => {
        state.src = fillVersions(state.src);
      });
    },
  },
  buildEnd: ({ srcDir, outDir }) => {
    writeForAgents(MENU, srcDir, outDir, `https://levanify.github.io${base}`);
    for (const [from, to] of Object.entries(MOVED)) {
      const file = join(outDir, `${from}.html`);
      if (existsSync(file)) throw new Error(`${from} moved, but there is a page again.`);
      mkdirSync(dirname(file), { recursive: true });
      const page = `<!doctype html><meta charset="utf-8"><title>Moved</title>
<meta http-equiv="refresh" content="0; url=${base}${to}"><a href="${base}${to}">This page moved.</a>
`;
      writeFileSync(file, page);
    }
  },
  lang: "en-GB",
  cleanUrls: true,
  lastUpdated: true,
  // Links to a program on the reader's own computer.
  ignoreDeadLinks: [/^https?:\/\/(localhost|127\.0\.0\.1)/],
  head: [["link", { rel: "icon", type: "image/svg+xml", href: `${base}logo.svg` }]],
  themeConfig: {
    logo: { light: "/logo.svg", dark: "/logo-dark.svg" },
    search: { provider: "local" },
    outline: [2, 3],
    // 31 December 2026 is the same for everybody. 12/31/26 is not.
    lastUpdated: { formatOptions: { dateStyle: "long", forceLocale: true } },
    nav: [
      { text: "Get started", link: "/start/set-up", activeMatch: "^/start/" },
      { text: "Integrate", link: "/integrate/how-it-fits", activeMatch: "^/integrate/" },
      { text: "SDKs", link: "/sdks/", activeMatch: "^/sdks/" },
      { text: "Reference", link: "/reference/settings", activeMatch: "^/reference/" },
      { text: "Project", link: "/project/releases", activeMatch: "^/project/" },
    ],
    sidebar: MENU,
    socialLinks: [{ icon: "github", link: "https://github.com/levanify/agent-kit-demo-app" }],
    editLink: {
      pattern: "https://github.com/levanify/agent-kit-docs/edit/main/:path",
      text: "Improve this page",
    },
  },
});
