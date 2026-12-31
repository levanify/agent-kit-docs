# Releases and upgrades

Every SDK can be installed alone. Their numbers do not belong together: these are the ones that this guide describes.

| | Version | |
| --- | --- | --- |
| [Agent Kit](/integrate/kit) | [%kit%](https://github.com/levanify/agent-kit/releases/tag/v%kit%) | One address for agents |
| [Access](/sdks/access) | [%access%](https://github.com/levanify/agent-access-sdk/releases/tag/v%access%) | Sign-in, products and permits |
| [Harness](/sdks/harness) | [%harness%](https://github.com/levanify/agent-harness-sdk/releases/tag/v%harness%) | Claude, GPT and Gemini in one conversation |
| [Brain](/sdks/brain) | [%brain%](https://github.com/levanify/agent-brain-sdk/releases/tag/v%brain%) | What a team knows |
| [Memory](/sdks/memory) | [%memory%](https://github.com/levanify/agent-memory-sdk/releases/tag/v%memory%) | What agents remember about a person |
| [Tables](/sdks/tables) | [%tables%](https://github.com/levanify/agent-tables-sdk/releases/tag/v%tables%) | Records, views and workflows |
| [Office](/sdks/office) | [%office%](https://github.com/levanify/agent-office-sdk/releases/tag/v%office%) | Spreadsheets, documents and slides |
| [Whiteboard](/sdks/whiteboard) | [%whiteboard%](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v%whiteboard%) | Boards to draw on |
| [Sites](/sdks/sites) | [%sites%](https://github.com/levanify/agent-sites-sdk/releases/tag/v%sites%) | Small websites |
| [Kanban](/sdks/kanban) | [%kanban%](https://github.com/levanify/agent-kanban-sdk/releases/tag/v%kanban%) | Projects and tasks |
| [CRM](/sdks/crm) | [%crm%](https://github.com/levanify/agent-crm-sdk/releases/tag/v%crm%) | People, companies and deals |
| [Video](/sdks/video) | [%video%](https://github.com/levanify/agent-video-sdk/releases/tag/v%video%) | Short films |
| [Doc Parser](/sdks/doc-parser) | [%doc-parser%](https://github.com/levanify/agent-doc-parser-sdk/releases/tag/v%doc-parser%) | Files into text |
| [Mail](/sdks/mail) | [%mail%](https://github.com/levanify/agent-mail-sdk/releases/tag/v%mail%) | Gmail and Outlook, without agents |
| [Demo](/start/quick-start) | [%demo%](https://github.com/levanify/agent-kit-demo-app/releases/tag/v%demo%) | All of them in one app |

The start of each SDK is in its README. To get exactly one of these versions, clone its tag:

```sh
git clone --branch v%tables% --depth 1 https://github.com/levanify/agent-tables-sdk.git
```

## Before you upgrade

**Make a backup, and check that you can restore it.** Most databases change when the new version starts, and an older version cannot open them afterwards.

### To Agent Kit 0.1 and Access 0.3

Access now keeps the products and the permits. The settings that named them in Kit and Access are gone. In short:

1. Note what `KIT_POLICY` allowed, and remove it. Access does not start while it is there.
2. Update Access and Kit together. Products can follow later.
3. Say that Memory is personal: `pnpm agent-access update memory --kind personal`. Otherwise it is open to every agent that may use all work products.
4. Give a [permit](/integrate/kit#start-it) for each product and organization that should go on.

Agents that are connected stay connected. Follow the exact steps of [Access](https://github.com/levanify/agent-access-sdk/blob/main/docs/self-hosting.md#from-02-to-03) and [Kit](https://github.com/levanify/agent-kit/blob/main/docs/installation.md#upgrade).

### To CRM 0.3

It takes organizations and people from Access, and agents use `/mcp` on port 4620. Link everybody who should keep their records **before** you upgrade: the new version cannot do it. [The steps](https://github.com/levanify/agent-crm-sdk#upgrading).

### From older versions

- **Tables before 0.4, and Whiteboard before 0.3**, had accounts of their own. The new versions cannot open those databases. Save your records or boards as files in the old version, and open them in the new one.
- **Office before 0.2.0**: some early versions had accounts of their own too. Download your files there, and upload them to a fresh database. Sharing and history do not come along.
