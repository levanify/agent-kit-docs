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
      { text: "Set up with an agent", link: "/start/set-up" },
      { text: "Requirements", link: "/start/requirements" },
      { text: "Run the demo", link: "/start/quick-start" },
      { text: "Tour the demo", link: "/start/tour" },
      { text: "Choose your products", link: "/start/choose" },
    ],
  },
  {
    text: "Integrate",
    items: [
      { text: "How it fits together", link: "/integrate/how-it-fits" },
      { text: "1. Single sign-in", link: "/integrate/sign-in" },
      { text: "2. One address for agents", link: "/integrate/kit" },
      { text: "3. Call products from your app", link: "/integrate/your-app" },
      { text: "4. Add a chat", link: "/integrate/chat" },
      { text: "5. Embed products in your app", link: "/integrate/embed" },
      { text: "Build your own product", link: "/integrate/your-product" },
      { text: "Connect a single product", link: "/integrate/agents" },
      { text: "Deploy to a server", link: "/integrate/deploy" },
      { text: "Data and backups", link: "/integrate/data" },
      { text: "Roll out to a team", link: "/integrate/roll-out" },
      { text: "Troubleshooting", link: "/integrate/troubleshooting" },
    ],
  },
  {
    text: "SDKs",
    items: [
      { text: "Overview", link: "/sdks/" },
      // Kit is documented on "One address for agents".
      ...SDKS.filter((id) => id !== "kit").map(sdk),
    ],
  },
  {
    text: "Reference",
    items: [
      { text: "Settings and ports", link: "/reference/settings" },
      { text: "HTTP and MCP basics", link: "/reference/api" },
      { text: "Glossary", link: "/reference/words" },
      {
        text: "Full SDK reference",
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
      { text: "How we test it", link: "/project/checks" },
      { text: "Benchmarks", link: "/project/benchmarks" },
      { text: "Contribute with an agent", link: "/project/work-on-it" },
      { text: "Earlier plans", link: "/project/history" },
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
