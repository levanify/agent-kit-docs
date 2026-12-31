# Tables

Structured records, views, forms, dashboards, and workflows that people and agents build together. If you've used Airtable, you'll feel right at home.

[Source](https://github.com/levanify/agent-tables-sdk) · [v%tables%](https://github.com/levanify/agent-tables-sdk/releases/tag/v%tables%) · Node 26 · port 4500 · [Full reference](/reference/sdks/tables)

**Use Tables when** you're tracking many items of the same kind as they move through stages—customers, applicants, orders, or assets.

[Get started](https://github.com/levanify/agent-tables-sdk#try-it) · [HTTP API](https://github.com/levanify/agent-tables-sdk#for-programs) · [Embed in your app](https://github.com/levanify/agent-tables-sdk#in-your-own-app) · [Settings](https://github.com/levanify/agent-tables-sdk#run-it-for-real) · [Custom views and widgets](https://github.com/levanify/agent-tables-sdk/blob/main/docs/extensions.md)

## Core concepts

| Concept | Description |
| --- | --- |
| **Base** | A complete project containing everything below—sharing happens at the base level |
| **Table** | A collection of records of one type, structured by fields |
| **Field** | Text, number, date, single/multi-select, person, attachments, formula, linked record, and more |
| **View** | Grid, kanban, calendar, timeline, Gantt, gallery, list, chart, or map, each with its own filters |
| **Form** | Collects responses directly as new records |
| **Page** | Live dashboards of metrics, charts, and lists backed by your records |
| **Workflow** | Trigger-action automations: update records, send an email, or post to Slack |

## Good to know

- Agents reference tables and fields by name (like `"Applicants"` and `"Stage"`) rather than opaque IDs. Related edits run in a single atomic batch—either all of them apply or none do.
- Call `GET /v1/edits` for every supported edit operation with examples, and `GET /v1/functions` for every formula function.
- Number fields display without decimals by default until you set `decimals`.

## Limitations

- One copy of the server for each database, also with a [Postgres server](/integrate/data).
- With the built-in database, large files need much memory. Keep them [in a bucket](/integrate/data#files) if you have many.
- Agents can't share or delete a base—only people can do that in the UI.
- Agents can expose a form publicly or create a public share link only when granted `publish` permission.
