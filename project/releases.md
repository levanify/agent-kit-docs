# Releases and upgrades

Choose a release to install one SDK. For a working example across all nine, start with the [demo v0.1.1](https://github.com/levanify/agent-kit-demo-app/releases/tag/v0.1.1) and follow the [quick start](/start/quick-start). The demo fixes each SDK to a particular commit so the same setup can be reproduced later.

## SDK releases

| SDK | Release | What to try |
| --- | --- | --- |
| [Access](/sdks/access) | [v0.1.0](https://github.com/levanify/agent-access-sdk/releases/tag/v0.1.0) | Manage sign-in, groups and what each agent may do across products. |
| [Harness](/sdks/harness) | [v0.1.0](https://github.com/levanify/agent-harness-sdk/releases/tag/v0.1.0) | Switch between Claude, GPT and Gemini in one conversation, with approvals for tool use. |
| [Memory](/sdks/memory) | [v0.5.0](https://github.com/levanify/agent-memory-sdk/releases/tag/v0.5.0) | Give a person’s agents shared memory, with separate spaces for personal and organization work. |
| [Brain](/sdks/brain) | [v0.1.0](https://github.com/levanify/agent-brain-sdk/releases/tag/v0.1.0) | Trace an answer across emails, meetings and attachments and cite the original records. |
| [Doc Parser](/sdks/doc-parser) | [v0.1.0](https://github.com/levanify/agent-doc-parser-sdk/releases/tag/v0.1.0) | Turn PDFs, scans and Office files into text and tables with Docling. |
| [Office](/sdks/office) | [v0.1.0-beta.8](https://github.com/levanify/agent-office-sdk/releases/tag/v0.1.0-beta.8) | Edit spreadsheets, documents and presentations together. PDF editing is in preview. |
| [Tables](/sdks/tables) | [v0.4.0](https://github.com/levanify/agent-tables-sdk/releases/tag/v0.4.0) | Build shared bases, forms, dashboards and workflows. |
| [Whiteboard](/sdks/whiteboard) | [v0.3.0](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v0.3.0) | Draw diagrams, map ideas and plan work together on a board. |
| [Sites](/sdks/sites) | [v0.1.0](https://github.com/levanify/agent-sites-sdk/releases/tag/v0.1.0) | Build and update websites that keep their own data on your server. |

## Before you upgrade

**Tables and Whiteboard changed how they store accounts.** Keep your current installation and a verified backup until you have checked the data and sharing permissions in the new one.

- **Tables v0.4.0** cannot open databases with the earlier local accounts. Export records from the old installation first. Use a fresh database and check the imported data. CSV transfers rows and does not preserve an entire base, its permissions or its workflows. See [Tables setup](/sdks/tables).
- **Whiteboard v0.3.0** cannot open a database from 0.2 or earlier. Save boards as files in the old version and open the files in the new one. The [changelog](https://github.com/levanify/agent-whiteboard-sdk/blob/v0.3.0/CHANGELOG.md) lists the removed account and invitation endpoints.
- **Office beta 8** refuses databases containing accounts from earlier published betas. Keep the old installation, download your files there, then import them into a fresh database. Sharing and history do not transfer with downloaded files. [Read the upgrade notes](https://github.com/levanify/agent-office-sdk/releases/tag/v0.1.0-beta.8).
- **Memory v0.5.0** supports personal and organization memories. Use one sign-in method at a time. For a shared server, [configure Agent Access](/integrate/sign-in) and confirm which memory your agent can use.
- **Brain v0.1.0** applies migrations on startup. Back up the database and retained files together. Allow time for the PostgreSQL table rewrite and index builds. Follow the [deployment notes](https://github.com/levanify/agent-brain-sdk/blob/v0.1.0/docs/analysis.md#deploying).

## Which code does the demo run?

All nine submodules and the [standalone installer](https://github.com/levanify/agent-kit-demo-app/blob/v0.1.1/kit/src/sdks.ts) in demo v0.1.1 use the exact commits behind the tags above. Office beta 8 names its package files `0.1.7`. Setup verifies the archive and the extracted WebAssembly engine against pinned SHA-256 hashes.

With the GitHub CLI installed and signed in, run `pnpm check:releases` to compare both sets of pins with published GitHub releases, including prereleases. This is a read-only check.

To see the revisions installed on your machine, run `git submodule status` in the demo checkout after setup. Use the [demo tool reference](/reference/tools) for that checkout. When connecting to another server, inspect its MCP tool list before using version-specific inputs.

## Install a specific version

For example, to try [Brain’s research tools](/sdks/brain#research-across-records), clone its release tag and follow the instructions in that checkout.

```sh
git clone --branch v0.1.0 --depth 1 https://github.com/levanify/agent-brain-sdk.git
cd agent-brain-sdk
pnpm install --frozen-lockfile
pnpm build
```

Memory also publishes an [installable package](https://github.com/levanify/agent-memory-sdk/releases/download/v0.5.0/agent-memory-sdk.tgz). The [documentation release](https://github.com/levanify/agent-kit-docs/releases/tag/v0.1.1) preserves this guide alongside the [demo source](https://github.com/levanify/agent-kit-demo-app/tree/v0.1.1).
