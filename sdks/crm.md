# CRM

Contacts, companies, deals, conversations, and follow-ups built for investment and sales teams.

[Source](https://github.com/levanify/agent-crm-sdk) · [v%crm%](https://github.com/levanify/agent-crm-sdk/releases/tag/v%crm%) · Node 26 · port 4620 · [Full reference](/reference/sdks/crm)

**Use CRM when** your team tracks relationships and needs to stay on top of every follow-up and commitment.

[Get started](https://github.com/levanify/agent-crm-sdk#try-it) · [Tools and HTTP API](https://github.com/levanify/agent-crm-sdk/blob/main/docs/integrations.md) · [Organization setup](https://github.com/levanify/agent-crm-sdk#work-with-your-organization) · [Upgrade from 0.2](https://github.com/levanify/agent-crm-sdk#upgrading)

## Visibility and permissions

CRM syncs organizations and users automatically from [Access](./access)—there's no separate user setup. Everyone in an organization sees all contacts and companies. For everything else:

- **Deals** are visible to the whole organization until assigned to a deal team, at which point only that team can see them.
- **Conversations and tasks** tied to a deal require access to that deal.
- **Private notes and tasks** are visible only to the person who created them.

Agents never see more than the user they act for.

## Good to know

- Conversations and their follow-up tasks are saved atomically so nothing slips through the cracks.
- Agents read a record and pass its `version` on update. Calling `history` returns every previous version.

## Limitations

- Designed for small teams.
- Several copies of the server need a [Postgres server](/integrate/data). The built-in database is for one, and also refuses the commands `pnpm member` and `pnpm privacy` while CRM runs.
- Pipeline stages are fixed, and records are archived rather than permanently deleted.
- No built-in calendar or email sync.
