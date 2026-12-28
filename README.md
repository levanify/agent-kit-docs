# Agent Kit documentation

The documentation of Agent Kit, an AI workspace that you run yourself, and of the nine open-source SDKs it is made of.

**Read it at [levanify.github.io/agent-kit-docs](https://levanify.github.io/agent-kit-docs/).**

[![Can we ship tomorrow? Watch the 56-second Agent Kit demo](public/film-link.jpg)](https://levanify.github.io/agent-kit-docs/#film)

[Releases, demo versions and upgrade notes](https://levanify.github.io/agent-kit-docs/project/releases) · [Demo source](https://github.com/levanify/agent-kit-demo-app)

## Change it

Every page is a Markdown file. A push to `main` publishes it.

```sh
pnpm install
pnpm dev
```

| Folder | |
| --- | --- |
| `start/` | Set it up, run the demo, choose your SDKs |
| `integrate/` | One sign-in, your app, a chat, servers |
| `sdks/` | A page for each SDK |
| `reference/` | Settings, API, words, and every agent tool. `tools.md` is written by `pnpm docs:tools` in the [demo](https://github.com/levanify/agent-kit-demo-app) |
| `examples/app/` | A small app with sign-in and a button that works in Tables |
