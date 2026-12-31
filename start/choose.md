# Choose your products

Use a single product or combine as many as you need. Every product runs on its own, and [Agent Kit](/integrate/kit) puts them behind a single address for your agents.

## What are you trying to do?

| If you need... | Use |
| --- | --- |
| Structured records with statuses, owners, dates, forms, and workflows | [Tables](/sdks/tables) |
| Excel, Word, and PowerPoint files that people and agents edit together | [Office](/sdks/office) |
| Flowcharts, sticky notes, and collaborative workshops | [Whiteboard](/sdks/whiteboard) |
| Lightweight websites or shared lists built by an agent | [Sites](/sdks/sites) |
| Project boards and task tracking | [Kanban](/sdks/kanban) |
| Contacts, companies, deals, and follow-ups | [CRM](/sdks/crm) |
| Short videos edited, commented on, and exported together | [Video](/sdks/video) |
| Answers grounded in your team's emails, meetings, and documents, with citations | [Brain](/sdks/brain) |
| Personal agent memory that carries across apps and assistants | [Memory](/sdks/memory) |
| A chat interface in your app that runs Claude, GPT, and Gemini | [Harness](/sdks/harness) |
| Clean text extracted from PDFs, scans, and Office files | [Doc Parser](/sdks/doc-parser) |
| A self-hosted email client for Gmail and Outlook (no agent access) | [Mail](/sdks/mail) |
| Something custom | [Build your own product](/integrate/your-product) |

## Products that are easy to confuse

**Memory vs. Brain?** Memory is private to one person and fills automatically from their agent conversations. Brain is shared with a team and holds only what people explicitly add. Use both if you want both.

**Tables vs. Office?** Tables is for structured records—many items of the same type moving through states, like customers or orders. Office is for bespoke files: a financial model with custom layout and formulas, a written report, or a slide deck.

**Tables vs. Kanban or CRM?** Tables is general-purpose; you define the schema. Kanban and CRM come with built-in concepts and rules for tasks and deals.

**Sites vs. a custom app?** Sites hosts static pages backed by lightweight collections, with no custom server code. If you need backend logic, payments, or transactional email, build a full app instead.

**Brain vs. Doc Parser?** Doc Parser extracts text from a file and stores nothing. Brain stores content and answers questions about it with sources.

## Common stacks

| Use case | Recommended products |
| --- | --- |
| **A team workspace for Claude, ChatGPT, or Codex** | Access, Agent Kit, Tables, Office |
| **An assistant embedded in your own app** | Harness, plus Memory so it remembers each user |
| **Search and Q&A over company documents** | Access, Brain, Doc Parser |
| **Try everything at once** | [The demo](./quick-start) |

## Do you need Access?

| Scenario | Sign-in method | Notes |
| --- | --- | --- |
| Just you, using one product | Owner key | Each product generates one locally—zero setup |
| A team, multiple products, or Agent Kit | [Access](/integrate/sign-in) | One lightweight server for single sign-in across everything |
| Users of an existing app | `HOST_APP_URL`, `HOST_APP_SECRET` | Your app vouches for signed-in users. [Learn how](/sdks/access#use-the-sign-in-you-have) |

::: warning Choose before real work begins
Switching sign-in methods later assigns new user IDs, so people won't be able to open items they created under the previous method.
:::
