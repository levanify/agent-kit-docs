# SDKs overview

Every SDK runs independently. Combine them with Access for single sign-in, and connect them to [Agent Kit](/integrate/kit) so agents reach everything through one address.

| SDK | Summary | Available in Kit |
| --- | --- | --- |
| [Tables](./tables) | Records, views, forms, and workflows | Yes |
| [Office](./office) | Spreadsheets, documents, and presentations | Yes |
| [Whiteboard](./whiteboard) | Collaborative canvases and diagrams from text | Yes |
| [Sites](./sites) | Lightweight websites with their own data | Yes |
| [Kanban](./kanban) | Project boards and task tracking | Yes |
| [CRM](./crm) | Contacts, companies, deals, and follow-ups | Yes |
| [Video](./video) | Short videos edited and reviewed together | Yes |
| [Brain](./brain) | Shared team knowledge with citations | Yes |
| [Memory](./memory) | Personal memory shared across a user's agents | Yes (personal) |
| [Harness](./harness) | Claude, GPT, and Gemini in one conversation | Calls Kit |
| [Access](./access) | Single sign-in, sharing, and agent permissions | Required by Kit |
| [Doc Parser](./doc-parser) | Extract text from PDFs, scans, and Office files | No (server-side) |
| [Mail](./mail) | Self-hosted email client for Gmail and Outlook | No |

[Releases](/project/releases) · [Full SDK reference](/reference/sdks/) · [Build your own product](/integrate/your-product)

## What every SDK shares

- **Self-hosted by default.** Everything you create stays on your servers. Model providers only see what you explicitly send to them.
- **No database to install.** Every product except Office has its database built in, and [can use a Postgres server](/integrate/data) instead.
- **No AI key required to start.** Adding a model key unlocks chat in Harness, automatic labels and facts in Brain, fact extraction in Memory, and AI fields in Tables.
- **Flexible sign-in.** Run solo with an owner key, share with a team via Access, or plug into your own app's authentication.
- **Least-privilege agents.** An agent can never see or do more than the user it acts for.
- **Open source.** Licensed under Apache-2.0 (Office is MIT).
