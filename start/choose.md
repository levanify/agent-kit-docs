# Choose your products

Take one product, or several. Each runs alone, and [Agent Kit](/integrate/kit) puts all of them behind one address for agents.

## What do you want to do?

| You want | Take |
| --- | --- |
| Lists of things with states, owners and dates. Forms. Workflows | [Tables](/sdks/tables) |
| Excel, Word and PowerPoint files that people and agents edit | [Office](/sdks/office) |
| Flowcharts, sticky notes, workshops | [Whiteboard](/sdks/whiteboard) |
| A small website or shared list, made by an agent | [Sites](/sdks/sites) |
| Tasks on a project board | [Kanban](/sdks/kanban) |
| People, companies, deals and follow-ups | [CRM](/sdks/crm) |
| Videos that are cut, commented on and exported | [Video](/sdks/video) |
| Answers from a team's emails, meetings and documents, with sources | [Brain](/sdks/brain) |
| Agents that remember a person from one app to the next | [Memory](/sdks/memory) |
| A chat in your own app that runs Claude, GPT and Gemini | [Harness](/sdks/harness) |
| Text out of PDFs, scans and Office files | [Doc Parser](/sdks/doc-parser) |
| An email client for Gmail and Outlook, without agents | [Mail](/sdks/mail) |
| Something that is not here | [A product of your own](/integrate/your-product) |

## Ones that are easy to mix up

**Memory or Brain?** Memory belongs to one person and fills itself from their conversations with agents. Brain belongs to a team and holds only what somebody chose to put in. Use both if you want both.

**Tables or Office?** Tables is for records: many things of the same kind that change state, such as customers or orders. Office is for files: a model with its own layout and formulas, a report, a deck.

**Tables, Kanban or CRM?** Tables is what you make of it. Kanban and CRM already know what a task or a deal is, and have rules for them.

**Sites or your own app?** Sites are static pages with data and no server code of their own. If you need server code, payments or email, build an app.

**Brain or Doc Parser?** Doc Parser turns one file into text and keeps nothing. Brain keeps text and answers questions about it.

## Common combinations

| | |
| --- | --- |
| **A team workspace in Claude, ChatGPT or Codex** | Access, Agent Kit, Tables, Office |
| **An assistant in your own app** | Harness, and Memory so that it knows its user |
| **Answers from company documents** | Access, Brain, Doc Parser |
| **Everything** | [The demo](./quick-start) |

## Do you need Access?

| Who uses it | Use | |
| --- | --- | --- |
| Only you, with one product | An owner key | Each product makes one for you on your own computer. Nothing to set up |
| A team, or several products, or Agent Kit | [Access](/integrate/sign-in) | One more small server. People sign in once |
| The people of an app you have already | `HOST_APP_URL`, `HOST_APP_SECRET` | Your app says who somebody is. [How](/sdks/access#use-the-sign-in-you-have) |

::: warning Decide before real work begins
Decide this before people begin. If you change it later, they count as new people and cannot open what they made before.
:::
