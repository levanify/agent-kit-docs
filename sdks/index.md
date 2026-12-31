# SDKs at a glance

Each runs alone. Together they share one sign-in, and agents reach them through [Agent Kit](/integrate/kit).

| | In one sentence | In Kit |
| --- | --- | --- |
| [Tables](./tables) | Records, views, forms and workflows | yes |
| [Office](./office) | Spreadsheets, documents and slides | yes |
| [Whiteboard](./whiteboard) | Boards to draw on together | yes |
| [Sites](./sites) | Small websites with their own data | yes |
| [Kanban](./kanban) | Projects and tasks on a board | yes |
| [CRM](./crm) | People, companies, deals and follow-ups | yes |
| [Video](./video) | Short films that are cut and commented on together | yes |
| [Brain](./brain) | What a team knows, with sources | yes |
| [Memory](./memory) | One memory for each person, shared by their agents | yes, and personal |
| [Harness](./harness) | Claude, GPT and Gemini in one conversation | uses Kit |
| [Access](./access) | One sign-in, sharing and permissions for all products | Kit needs it |
| [Doc Parser](./doc-parser) | Files into text | no, for your server |
| [Mail](./mail) | An email client for Gmail and Outlook | no |

[Versions](/project/releases) · [Every tool, address and command](/reference/sdks/) · [Make one of your own](/integrate/your-product)

## What they share

- **You run them.** What you make stays on your server. A model provider sees what you send to its model.
- **They work without an AI key.** A key adds the chat in Harness, labels and facts in Brain, facts in Memory and AI fields in Tables.
- **The same choices for who comes in.** An owner key for you alone, Access for a team, or the sign-in of your own app.
- **An agent never does more than its person may.**
- **Open source**, under Apache-2.0. Office is under MIT.
