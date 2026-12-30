# Releases and upgrades

Install one SDK or use the [managed walkthrough](/integrate/managed). The [demo](https://github.com/levanify/agent-kit-demo-app/releases/tag/v0.2.0) pins a tested set. Mail is a separate evaluation. CRM requires repository access.

## SDK releases

Use Agent Kit [v0.1.0-beta.5](https://github.com/levanify/agent-kit/releases/tag/v0.1.0-beta.5) for one MCP endpoint. The SDKs remain independently installable.

| SDK | Release | What to try |
| --- | --- | --- |
| [Access](/sdks/access) | [v0.2.3](https://github.com/levanify/agent-access-sdk/releases/tag/v0.2.3) | Manage sign-in, groups and what each agent may do across products. |
| [Harness](/sdks/harness) | [v0.3.0](https://github.com/levanify/agent-harness-sdk/releases/tag/v0.3.0) | Switch between Claude, GPT and Gemini in one conversation, with approvals for tool use. |
| [Memory](/sdks/memory) | [v0.8.0](https://github.com/levanify/agent-memory-sdk/releases/tag/v0.8.0) | Give a person’s agents shared memory, with separate spaces for personal and organization work. |
| [Brain](/sdks/brain) | [v0.4.0](https://github.com/levanify/agent-brain-sdk/releases/tag/v0.4.0) | Trace an answer across emails, meetings and attachments and cite the original records. |
| [Doc Parser](/sdks/doc-parser) | [v0.2.0](https://github.com/levanify/agent-doc-parser-sdk/releases/tag/v0.2.0) | Turn PDFs, scans and Office files into text and tables with Docling. |
| [Office](/sdks/office) | [v0.1.0-beta.11](https://github.com/levanify/agent-office-sdk/releases/tag/v0.1.0-beta.11) | Edit spreadsheets, documents and presentations together. PDF editing is in preview. |
| [Tables](/sdks/tables) | [v0.8.0](https://github.com/levanify/agent-tables-sdk/releases/tag/v0.8.0) | Build shared bases, forms, dashboards and workflows. |
| [Whiteboard](/sdks/whiteboard) | [v0.6.0](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v0.6.0) | Draw diagrams, map ideas and plan work together on a board. |
| [Sites](/sdks/sites) | [v0.4.0](https://github.com/levanify/agent-sites-sdk/releases/tag/v0.4.0) | Build and update websites that keep their own data on your server. |
| [Kanban](/sdks/kanban) | [v0.2.0](https://github.com/levanify/agent-kanban-sdk/releases/tag/v0.2.0) | Create a task and check links as a second viewer |
| [CRM](/sdks/crm) | [v0.2.0](https://github.com/levanify/agent-crm-sdk/releases/tag/v0.2.0) | Reopen a deal with the current team permissions |
| [Video](/sdks/video) | [v0.2.0](https://github.com/levanify/agent-video-sdk/releases/tag/v0.2.0) | Start a render and poll its original job |
| [Mail](/sdks/mail) | [v0.1.0-beta.1](https://github.com/levanify/agent-mail-sdk/releases/tag/v0.1.0-beta.1) | Review a draft in the standalone private beta |

## Verification scope

| Check | What ran | What it establishes |
| --- | --- | --- |
| [Demo setup and policy](https://github.com/levanify/agent-kit-demo-app/blob/v0.2.0/test/managed.test.ts) | 15 demo unit tests, including all 511 nonempty product selections | Configured targets, Access grants, personal Memory isolation and removal of disabled endpoints |
| Service startup | Each of the nine products on its own, then Tables, Brain and Kanban together | Expected discovery, consent and mixed task replay. The Office, Sites and Whiteboard tour steps skip when their Tables base is missing. |
| [Demo integration](https://github.com/levanify/agent-kit-demo-app/blob/v0.2.0/test/integration/demo.test.ts) | 22 checks on the public set and 23 on the full set, including a new consent-change regression test | The walkthrough, sharing, revocation, private Memory replay, real Docling conversion and Harness calls with a scripted model |
| [Gateway handoff](https://github.com/levanify/agent-kit/pull/6/checks) | The Chrome pilot, multi-product suite and public reference checks. The local two-user run also exercises CRM. | Editors, explicit Sites approval, viewer restrictions, access-checked links and tool fallback |
| [Office beta](https://github.com/levanify/agent-office-sdk/pull/70/checks) | Linux checks across 12 test groups, an arm64 packaging rehearsal and 11 additional macOS files across verification runs | SDK tests, both calculation engines and recovery on supported test platforms. The beta has no production qualification. |
| [Mail](/sdks/mail) | 31 synthetic API and browser tests | Provider behavior in fixtures. No real mailbox or outbound email was used. |

The [managed walkthrough](/integrate/managed) explains where to add tests when a product changes. Configuration coverage does not establish end-to-end coverage for every combination. Validate live Gmail or Graph connections, desktop client builds, real model task selection, sustained load and recovery in the intended environment before a customer rollout.

## Before you upgrade

**Tables and Whiteboard changed how they store accounts.** Keep your current installation and a verified backup until you have checked the data and sharing permissions in the new one.

- **Tables v0.4.0** cannot open databases with the earlier local accounts. Export records from the old installation first. Use a fresh database and check the imported data. CSV transfers rows and does not preserve an entire base, its permissions or its workflows. See [Tables setup](/sdks/tables).
- **Whiteboard v0.3.0** cannot open a database from 0.2 or earlier. Save boards as files in the old version and open the files in the new one. The [changelog](https://github.com/levanify/agent-whiteboard-sdk/blob/v0.3.0/CHANGELOG.md) lists the removed account and invitation endpoints.
- **Office beta 8** refuses databases containing accounts from earlier published betas. Keep the old installation, download your files there, then import them into a fresh database. Sharing and history do not transfer with downloaded files. [Read the upgrade notes](https://github.com/levanify/agent-office-sdk/releases/tag/v0.1.0-beta.8).
- **Memory v0.5.0** supports personal and organization memories. Use one sign-in method at a time. For a shared server, [configure Agent Access](/integrate/sign-in) and confirm which memory your agent can use.
- **Brain v0.1.0** applies migrations on startup. Back up the database and retained files together. Allow time for the PostgreSQL table rewrite and index builds. Follow the [deployment notes](https://github.com/levanify/agent-brain-sdk/blob/v0.1.0/docs/analysis.md#deploying).

## Which code does the demo run?

The demo pins exact commits in Git submodules and in `kit/src/sdks.ts`. Check these against published tags with `pnpm check:releases` from a checkout that has access to CRM. A user without that access can run the public products. Mail has a separate standalone beta and is outside the managed walkthrough.

## Install a specific version

For example, to try [Brain’s research tools](/sdks/brain#research-across-records), clone its release tag and follow the instructions in that checkout.

```sh
git clone --branch v0.4.0 --depth 1 https://github.com/levanify/agent-brain-sdk.git
cd agent-brain-sdk
pnpm install --frozen-lockfile
pnpm build
```

Memory also publishes an [installable package](https://github.com/levanify/agent-memory-sdk/releases/download/v0.8.0/agent-memory-sdk.tgz). The [documentation release](https://github.com/levanify/agent-kit-docs/releases/tag/v0.2.0) preserves this guide alongside the [demo source](https://github.com/levanify/agent-kit-demo-app/tree/v0.2.0).
