# Settings and ports

## Who comes in

The same in every product. Set **exactly one** of these:

| Settings | For |
| --- | --- |
| `AGENT_ACCESS_URL`, `AGENT_ACCESS_ID`, `AGENT_ACCESS_SECRET` | A team, and everything behind Agent Kit. [How](/integrate/sign-in) |
| `HOST_APP_URL`, `HOST_APP_SECRET` | The people of your own app. [How](/sdks/access#use-the-sign-in-you-have) |
| `OWNER_KEY` | You alone |

On your own computer you can set none. The product then makes an owner key and prints it. CRM and Mail do not know the second one. Without Access, CRM gives out [tokens of its own](https://github.com/levanify/agent-crm-sdk#keep-a-workspace-on-your-own-computer).

## Each product

**Its address** is the setting for the address that people type. On a server it has to be set.

| | Port | Its address | Where data is kept | Is it up? |
| --- | --- | --- | --- | --- |
| Kit | 4600 | `KIT_ORIGIN` | nowhere | `/healthz` |
| Access | 8788 | `APP_ORIGIN` | `DATABASE_URL` or `DATA_DIR` | `/healthz`, and `/readyz` with its database |
| Tables | 4500 | `ORIGIN` | `DATABASE` | `/healthz` |
| Whiteboard | 4400 | `ORIGIN` | `DATABASE` | `/healthz` |
| Office | 4100 | `OFFICE_ADDRESS` | `OFFICE_DATABASE`, `OFFICE_FILES` | `/health` |
| Sites | 8787 | `APP_ORIGIN` | `DATABASE_URL` or `DATA_DIR` | `/healthz` |
| Brain | 4747 | `AGENT_BRAIN_ORIGIN` | `AGENT_BRAIN_DB` or `AGENT_BRAIN_HOME` | `/healthz` |
| Memory | 7490 | `AGENT_MEMORY_ORIGIN` | `AGENT_MEMORY_DATABASE_URL` or `AGENT_MEMORY_HOME` | `/healthz` |
| Kanban | 4600, or 4610 beside Kit | `ORIGIN` | `KANBAN_DB` | the page itself |
| CRM | 4620 | `CRM_ORIGIN` | `CRM_DB` | `/health` |
| Video | 4800 | `ORIGIN` | `DATABASE` | `/healthz` |
| Harness | 4700, and 4710 for its chat | `ORIGIN` | `HARNESS_DATA_DIR` | `/health` |
| Doc Parser | 5001 | | nowhere | `/ready` |
| Mail | 3000 | `MAIL_ORIGIN` | `data/mail.sqlite` | the page itself |

`PORT` sets another port, also in Office, whose container takes `OFFICE_PORT`. The page of each [SDK](/sdks/) links to all its settings.

## Kit

| Setting | |
| --- | --- |
| `KIT_ORIGIN` | Its address. Needed |
| `KIT_REFERENCE_KEYS` | Turns on [links between products](/integrate/kit#link-things-across-products). Keep them: with a new key old links end |
| `KIT_MAX_IN_FLIGHT` | How many calls one organization may have at the same time. 64 |

`KIT_MCP` is a setting of Harness: the address of Kit.
