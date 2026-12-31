# Agent Kit Documentation

The documentation site for Agent Kit—open-source workspace products that people and AI agents use together on your own servers.

**Read it at [levanify.github.io/agent-kit-docs](https://levanify.github.io/agent-kit-docs/).**

[![One company, five agents: watch the 3-minute film about Agent Kit](public/film-link.jpg)](https://levanify.github.io/agent-kit-docs/#film)

## Local development

Install the Node version listed in `.node-version`, along with pnpm (`npm install --global pnpm@10.11.1`).

```sh
pnpm install
pnpm dev      # preview pages while you write
pnpm check    # run all checks required by CI
```

Every page is a Markdown file, and pushes to `main` publish automatically. See [AGENTS.md](AGENTS.md) for where everything lives.

## Updating after an SDK release

```sh
GH_TOKEN=$(gh auth token) pnpm versions
pnpm check
```

`pnpm versions` fetches the latest release of each SDK from GitHub, updates `versions.json`, and regenerates the pages in `reference/sdks/`. All other pages pull their version numbers from `versions.json`.

License: Apache-2.0.
