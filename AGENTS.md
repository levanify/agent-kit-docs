# Agent Kit documentation

The website about Agent Kit, for people who use it and for their agents. It says what is true now, in plain words.

```sh
npm install --global pnpm@10.11.1   # once
pnpm install
pnpm dev                            # look at a page while you write
pnpm check                          # before you are done. CI runs the same
```

`pnpm check` runs the standard, lint and format, types, the build of the site, and the tests. The tests read the built site.

## Where things go

| Change | Place |
| --- | --- |
| Start with the demo or an agent | `start/` |
| How the parts work together | `integrate/` |
| Databases, files, backups, and how to go back | `integrate/data.md`. Other pages link to it and do not repeat it. The order of an upgrade is in `project/releases.md` |
| One SDK: what it is for, its limits, links to its documents | `sdks/<id>.md`. How to use it in detail belongs in the repository of the SDK |
| The version of an SDK | `versions.json`, by `pnpm versions`. In a page write `%tables%` for the version of Tables |
| What an SDK offers | `catalogue.json` in its repository. `pnpm reference` writes `reference/sdks/` from it |
| What a tool does, in one sentence | `pnpm texts` asks the products, and writes `reference/sdks/texts.json` |
| A new SDK | `versions.json`, its name in `.vitepress/sdks.ts`, `sdks/<id>.md`, a line in `sdks/index.md`, `start/choose.md`, `reference/settings.md` and `project/releases.md`, a sign in `Home.vue` |
| The numbers on the page of benchmarks | `pnpm versions` writes `project/benchmarks.table.md` from the releases. The words around it are in `project/benchmarks.md` |
| What agents get: `llms.txt`, and every page as Markdown | `.vitepress/for-agents.ts`. It follows the menu in `.vitepress/config.ts` |
| A page that moves | `MOVED` in `.vitepress/config.ts`, so that old links still work |
| A setting, name or address that is gone | The list in `tests/words.test.ts`, with the reason |
| Code that readers copy whole | `examples/app/` |
| A check that needs other websites or repositories | `.github/workflows/nightly.yml` |

## After releases

1. `GH_TOKEN=$(gh auth token) pnpm versions` reads the latest release of every repository, and writes the reference for them.
2. `pnpm texts`, with the products installed next to this repository, if tools are new or work in another way.
   Then `pnpm reference --released`.
3. `pnpm check`, and `pnpm links` to ask every other website.

## Rules

| Rule | Enforced by |
| --- | --- |
| A link inside the site leads to a page and a part that is there | `tests/links.test.ts` |
| A link to a file or heading of another repository is right | `tests/links.test.ts`, for repositories next to this one. At night for all |
| A link to another website works | `pnpm links`, at night |
| Nothing names a setting, version or product that is gone | `tests/words.test.ts` |
| No version is written into a page | `tests/words.test.ts`. An unknown name between `%` stops the build |
| Samples in TypeScript compile, in JSON can be read, and for a terminal have right syntax | `tests/samples.test.ts` |
| Nobody edits `reference/sdks/*.md` by hand, and they fit `versions.json` | `tests/reference.test.ts` |
| The reference, the versions and the benchmarks are those of the latest releases | At night |
| Every page of the menu is there as Markdown for agents, with whole addresses | `tests/agents.test.ts` |
| A setting on the page of settings is one that the product reads | `tests/settings.test.ts`, for repositories next to this one |
| The example app does what its page says | `tests/example.test.ts`, types |
| The pages from before 30 December 2026 in `public/plan` are only linked from the page that says so. Do not change them | `tests/words.test.ts` for the links. The rest is judgment |

These need judgment:

- Short sentences and ordinary words. Say what a reader can do, not how it was built.
- Do not claim what nobody tried. Say so on the page.
- When a test or a rule looks wrong, or after three tries that failed, stop and say so in the pull request. Do not change the check.
