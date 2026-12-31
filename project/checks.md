# How it is checked

Most changes to Agent Kit are written by AI agents, and nobody reads every line. So a machine has to notice when something breaks. This page says what it looks at, and what it cannot see.

## The way of a change

| Step | What happens | How long |
| --- | --- | --- |
| **While working** | One command, `pnpm check`, tells whether a change is done. In Office it is `bun run check` | minutes |
| **Pull request** | GitHub runs the same command on a clean computer, and installs the packages as a user would | under four minutes. Office about five |
| **Guard** | The rules of `main` judge the change. A change cannot loosen the rules that judge it | seconds |
| **Merge** | Only when all of this passed. That is true for the owners too | |
| **Every night** | The slow tests: thousands of random cases, old databases, whole browsers, all products together | minutes. Office a few hours |
| **Release** | GitHub builds the files from the tag and attaches them, with a checksum for each | minutes |

## What `pnpm check` asks

1. **The standard.** Every repository has the same [rules](https://github.com/levanify/agent-kit/blob/main/standard/standard.mjs): a guide for agents, small files, strict types, no test that is switched off, no exception without an end date.
2. **Types and lint.** Forgotten errors, lost promises and import cycles do not pass.
3. **Tests.** They use what you use: the page, HTTP and MCP. They do not look at how the code is written.
4. **The catalogue.** `catalogue.json` lists every tool, address, function and command, each with a test. Something new without a test does not pass. [This site shows the lists](/reference/sdks/).

## What the tests try

- **Everybody.** Each action is tried as its owner, a colleague, a stranger, and an agent that may only read.
- **Twice.** The same request again must not do the same thing twice.
- **At the same time.** Two people change one thing, in every order. Nothing that somebody wrote may be lost.
- **Anything.** Random texts, formulas, files and steps. A case that fails is kept as an ordinary test.
- **Older versions.** A new version opens the databases of released ones.
- **Together.** The demo installs every product from its release. Two people then work in it, through Agent Kit.

A test that never fails proves nothing. So we broke each product on purpose, in many places, and looked whether a test noticed. Where none did, we wrote one.

## What is not proven

- **No outside security review yet.** Have a person look at it before strangers use it.
- **Little use in production.** Tests know the mistakes that somebody thought of.
- **The panels in desktop apps.** They were tried in Chrome, and not in the apps of Claude, ChatGPT and Codex.
- **Mail** was tried with a copy of Gmail's and Outlook's answers, and not with real mailboxes.
- **Office** has functions that no test guards yet. Its [known gaps](https://github.com/levanify/agent-office-sdk/blob/main/docs/known-gaps.md) name them.

How *well* the products work is another question. The [benchmarks](./benchmarks) answer it.
