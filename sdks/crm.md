# CRM

People, companies, deals, conversations and follow-ups for investment and sales teams.

[Source](https://github.com/levanify/agent-crm-sdk) · [v%crm%](https://github.com/levanify/agent-crm-sdk/releases/tag/v%crm%) · Node 26 · port 4620 · [everything it offers](/reference/sdks/crm)

**Use it when** a team keeps contact with people and must not forget what it promised.

[Start it](https://github.com/levanify/agent-crm-sdk#try-it) · [Tools and HTTP API](https://github.com/levanify/agent-crm-sdk/blob/main/docs/integrations.md) · [Work with your organization](https://github.com/levanify/agent-crm-sdk#work-with-your-organization) · [Upgrade from 0.2](https://github.com/levanify/agent-crm-sdk#upgrading)

## Who sees what

CRM takes organizations and people from [Access](./access). Nobody has to be added or linked in CRM. Everybody in the organization sees all people and companies. For the rest:

- **A deal** is for everybody until it has a team. Then only its team sees it.
- **A conversation or task** that belongs to a deal needs access to that deal.
- **A private note or task** is only for whoever made it.

An agent never sees more than its person.

## Good to know

- A conversation and its follow-up are saved together, so none gets lost.
- An agent reads a record and sends its `version` with a change. `history` shows every earlier version.

## Limits

- Made for small teams, on one server.
- The steps of a pipeline cannot be changed. Records are archived, never deleted.
- No connection to calendars or mailboxes.
