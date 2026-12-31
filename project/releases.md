# Releases and upgrades

Each SDK is versioned and released independently. Here are the versions covered by this documentation:

| Component | Version | Summary |
| --- | --- | --- |
| [Agent Kit](/integrate/kit) | [%kit%](https://github.com/levanify/agent-kit/releases/tag/v%kit%) | Single MCP address for agents |
| [Access](/sdks/access) | [%access%](https://github.com/levanify/agent-access-sdk/releases/tag/v%access%) | Single sign-in, products, and permits |
| [Harness](/sdks/harness) | [%harness%](https://github.com/levanify/agent-harness-sdk/releases/tag/v%harness%) | Claude, GPT, and Gemini in one conversation |
| [Brain](/sdks/brain) | [%brain%](https://github.com/levanify/agent-brain-sdk/releases/tag/v%brain%) | Shared team knowledge with citations |
| [Memory](/sdks/memory) | [%memory%](https://github.com/levanify/agent-memory-sdk/releases/tag/v%memory%) | Personal agent memory |
| [Tables](/sdks/tables) | [%tables%](https://github.com/levanify/agent-tables-sdk/releases/tag/v%tables%) | Records, views, forms, and workflows |
| [Office](/sdks/office) | [%office%](https://github.com/levanify/agent-office-sdk/releases/tag/v%office%) | Spreadsheets, documents, and slides |
| [Whiteboard](/sdks/whiteboard) | [%whiteboard%](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v%whiteboard%) | Collaborative canvases |
| [Sites](/sdks/sites) | [%sites%](https://github.com/levanify/agent-sites-sdk/releases/tag/v%sites%) | Lightweight websites |
| [Kanban](/sdks/kanban) | [%kanban%](https://github.com/levanify/agent-kanban-sdk/releases/tag/v%kanban%) | Project boards and tasks |
| [CRM](/sdks/crm) | [%crm%](https://github.com/levanify/agent-crm-sdk/releases/tag/v%crm%) | Contacts, companies, and deals |
| [Video](/sdks/video) | [%video%](https://github.com/levanify/agent-video-sdk/releases/tag/v%video%) | Short video editing and review |
| [Doc Parser](/sdks/doc-parser) | [%doc-parser%](https://github.com/levanify/agent-doc-parser-sdk/releases/tag/v%doc-parser%) | Document-to-text extraction |
| [Mail](/sdks/mail) | [%mail%](https://github.com/levanify/agent-mail-sdk/releases/tag/v%mail%) | Gmail and Outlook client (no agents) |
| [Demo](/start/quick-start) | [%demo%](https://github.com/levanify/agent-kit-demo-app/releases/tag/v%demo%) | All products wired into one app |

Each SDK's README covers installation. To check out a specific release, clone its tag:

```sh
git clone --branch v%tables% --depth 1 https://github.com/levanify/agent-tables-sdk.git
```

## Before you upgrade

**Back up your data and verify that you can restore it.** Most products run automatic database migrations on startup, and older versions won't be able to read a migrated database.

### Upgrading to Agent Kit 0.1 and Access 0.3

Access now stores all product registrations and permits centrally, replacing the old environment variables in Kit and Access. In brief:

1. Record what `KIT_POLICY` allowed, then remove it—Access refuses to start if `KIT_POLICY` is still set.
2. Upgrade Access and Kit together. Individual products can follow afterward.
3. Mark Memory as a personal product (`pnpm agent-access update memory --kind personal`), otherwise it will be exposed to every agent granted access to work products.
4. Recreate [permits](/integrate/kit#start-it) for each product and organization.

Existing user app connections stay intact. Follow the full upgrade guides for [Access](https://github.com/levanify/agent-access-sdk/blob/main/docs/self-hosting.md#from-02-to-03) and [Kit](https://github.com/levanify/agent-kit/blob/main/docs/installation.md#upgrade).

### Upgrading to CRM 0.3

CRM now reads organizations and users directly from Access and exposes its MCP endpoint at `/mcp` on port 4620. Link every existing user who needs to keep their records **before** upgrading—the new version can't perform that migration. See the [CRM upgrade steps](https://github.com/levanify/agent-crm-sdk#upgrading).

### Upgrading from older versions

- **Tables before 0.4 and Whiteboard before 0.3** used built-in user accounts, and newer versions cannot open those databases directly. Export your bases or boards as files from the old version, then import them into the new one.
- **Office before 0.2.0** also had early builds with standalone accounts. Download your files from the old instance and upload them to a fresh database (sharing settings and edit history don't carry over).
