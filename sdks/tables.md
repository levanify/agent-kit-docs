# Tables

Records, views, forms, dashboards and workflows that people and agents work in together. If you know Airtable, you know Tables.

[Source](https://github.com/levanify/agent-tables-sdk) · [v%tables%](https://github.com/levanify/agent-tables-sdk/releases/tag/v%tables%) · Node 26 · port 4500 · [everything it offers](/reference/sdks/tables)

**Use it when** you have many things of one kind that change state: customers, applicants, orders.

[Start it](https://github.com/levanify/agent-tables-sdk#try-it) · [HTTP API](https://github.com/levanify/agent-tables-sdk#for-programs) · [In your own app](https://github.com/levanify/agent-tables-sdk#in-your-own-app) · [Settings](https://github.com/levanify/agent-tables-sdk#run-it-for-real) · [Views and widgets of your own](https://github.com/levanify/agent-tables-sdk/blob/main/docs/extensions.md)

## The parts

| | |
| --- | --- |
| **Base** | One project, with everything below. You share a base as a whole |
| **Table** | Records of one kind, with fields |
| **Field** | Text, number, date, choice, person, files, formula, link and more |
| **View** | Grid, kanban, calendar, timeline, gantt, gallery, list, chart or map, with its own filters |
| **Form** | Each answer becomes a record |
| **Page** | Numbers, charts and lists that follow the records |
| **Workflow** | When something happens, do something: change records, send an email, post to Slack |

## Good to know

- Agents use names, such as "Applicants" and "Stage", and not IDs. Edits that belong together go in one batch, which happens as a whole or not at all.
- `GET /v1/edits` lists every edit with an example, and `GET /v1/functions` every function for formulas.
- Numbers show without decimals until you set `decimals`.

## Limits

- One server for the same bases.
- Agents cannot share or delete a base. Only people can, on the page.
- Agents can open a form to the internet or make a public link only if their person lets them publish.
