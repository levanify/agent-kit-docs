# Agent Kit documentation

The website about Agent Kit: open-source products that people and AI agents work in together, on your own servers.

**Read it at [levanify.github.io/agent-kit-docs](https://levanify.github.io/agent-kit-docs/).**

[![Can we ship tomorrow? Watch the 56-second Agent Kit demo](public/film-link.jpg)](https://levanify.github.io/agent-kit-docs/#film)

## Change it

You need the Node version in `.node-version`, and pnpm: `npm install --global pnpm@10.11.1`.

```sh
pnpm install
pnpm dev      # look at it while you write
pnpm check    # what a pull request has to pass
```

Every page is a Markdown file. A push to `main` publishes it. [AGENTS.md](AGENTS.md) says where things go.

## After a release of an SDK

```sh
GH_TOKEN=$(gh auth token) pnpm versions
pnpm check
```

The first command asks GitHub for the latest release of every SDK, writes the numbers into `versions.json`, and writes the pages in `reference/sdks/` again. All other pages take their numbers from there.

Licence: Apache-2.0.
