# How we test it

Most changes in Agent Kit are written by AI agents, and no human reviews every single line. That means automated checks have to catch regressions reliably. Here's what our checks verify—and what they don't cover yet.

## How a change ships

| Stage | What happens | Typical time |
| --- | --- | --- |
| **Local development** | One command, `pnpm check` (`bun run check` in Office), verifies whether a change is ready | A few minutes |
| **Pull request** | GitHub Actions runs the exact same check on a clean runner, installing packages the way users do | Under 4 minutes (~5 for Office) |
| **Rule guard** | Checks the PR against the rules on `main`—a PR cannot weaken the checks that judge it | Seconds |
| **Merge** | Blocked until every check passes, including for repository owners | |
| **Nightly suite** | Slow, exhaustive tests: thousands of randomized cases, legacy database upgrades, full browser runs, and cross-product workflows | Minutes (a few hours for Office) |
| **Release** | GitHub builds release artifacts from the git tag and publishes them with checksums | Minutes |

## What `pnpm check` verifies

1. **Repository standard.** Every repo enforces the same [baseline rules](https://github.com/levanify/agent-kit/blob/main/standard/standard.mjs): an `AGENTS.md` guide, small files, strict TypeScript, no skipped tests, and expiration dates on every exception. In the repositories written with Effect, each file also has one kind, such as rules or services, and may only import what that kind allows.
2. **Types and linting.** Unhandled errors, floating promises, and circular imports fail the build.
3. **Black-box tests.** Tests exercise the real surfaces users rely on—the web UI, HTTP API, and MCP tools—rather than internal implementation details.
4. **Contract catalog.** `catalogue.json` lists every tool, endpoint, exported function, and CLI command alongside the tests that cover it. Adding anything untested fails the check. See the [full SDK reference](/reference/sdks/).

## What the test suite covers

- **Permissions.** Every action is tested as the owner, a teammate, an outsider, and a read-only agent.
- **Idempotency.** Repeating the same request must never apply a change twice.
- **Concurrency.** Simultaneous edits from multiple users are tested in every interleaving so no write is silently lost.
- **Fuzzing.** Randomized strings, formulas, files, and operation sequences; any failure becomes a permanent regression test.
- **Upgrade compatibility.** New versions open real databases produced by earlier releases, also the SQLite files from before the products used Postgres.
- **End-to-end integration.** The demo installs every product from its release artifacts and runs two-user workflows through Agent Kit.

A test suite that never fails proves nothing, so we deliberately injected bugs across every product to see if the tests caught them—and wrote new tests wherever they didn't.

## What isn't proven yet

- **No independent security audit.** Have someone review your deployment before exposing it to external users.
- **Limited production mileage.** Automated tests only catch failure modes someone anticipated.
- **Real storage and poolers.** The tests use a real Postgres, and stand-ins for S3 storage and for PgBouncer.
- **Desktop chat app panels.** Interactive panels have been tested in Chrome, not yet in the Claude, ChatGPT, or Codex desktop apps.
- **Live email accounts in Mail.** Mail has been tested against mocked Gmail and Outlook responses, not live mailboxes.
- **Unfinished Office coverage.** Some Office functions don't have automated test coverage yet—see its [known gaps](https://github.com/levanify/agent-office-sdk/blob/main/docs/known-gaps.md).

Tests tell you whether a product is correct; [Benchmarks](./benchmarks) measure how *well* it performs.
