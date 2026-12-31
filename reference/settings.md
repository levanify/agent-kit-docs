# Settings and ports

## Authentication

Every product uses the same sign-in configuration. Set **exactly one** of these:

| Environment variables | Mode |
| --- | --- |
| `AGENT_ACCESS_URL`, `AGENT_ACCESS_ID`, `AGENT_ACCESS_SECRET` | Team sign-in and Agent Kit integration ([setup guide](/integrate/sign-in)) |
| `HOST_APP_URL`, `HOST_APP_SECRET` | Reuse your existing app's authentication ([setup guide](/sdks/access#use-the-sign-in-you-have)) |
| `OWNER_KEY` | Single-user mode |

When running locally, you can omit all three—the product generates an owner key automatically and prints it in your terminal. CRM and Mail don't support host-app sign-in; without Access, CRM issues [its own workspace tokens](https://github.com/levanify/agent-crm-sdk#keep-a-workspace-on-your-own-computer).

## Each product

**Origin setting** specifies the public URL users type in their browser. You must set it when hosting on a server.

| Product | Default port | Origin setting | Data storage | Health check |
| --- | --- | --- | --- | --- |
| Kit | 4600 | `KIT_ORIGIN` | Stateless | `/healthz` |
| Access | 8788 | `APP_ORIGIN` | `DATABASE_URL` or `DATA_DIR` | `/healthz`, and `/readyz` (checks database) |
| Tables | 4500 | `ORIGIN` | `DATABASE_URL` or `DATABASE` | `/healthz` |
| Whiteboard | 4400 | `ORIGIN` | `DATABASE_URL` or `DATABASE` | `/healthz` |
| Office | 4100 | `OFFICE_ADDRESS` | `OFFICE_DATABASE`, and `OFFICE_FILES` or `S3_BUCKET` | `/health` |
| Sites | 8787 | `APP_ORIGIN` | `DATABASE_URL` or `DATA_DIR` | `/healthz` |
| Brain | 4747 | `AGENT_BRAIN_ORIGIN` | `AGENT_BRAIN_DB` or `AGENT_BRAIN_HOME` | `/healthz` |
| Memory | 7490 | `AGENT_MEMORY_ORIGIN` | `AGENT_MEMORY_DATABASE_URL` or `AGENT_MEMORY_HOME` | `/healthz` |
| Kanban | 4600 (or 4610 alongside Kit) | `ORIGIN` | `DATABASE_URL` or `KANBAN_DB` | `/healthz` (checks database) |
| CRM | 4620 | `CRM_ORIGIN` | `DATABASE_URL` or `CRM_DB` | `/health` |
| Video | 4800 | `ORIGIN` | `DATABASE_URL` or `DATABASE` | `/healthz` |
| Harness | 4700 (example chat on 4710) | `ORIGIN` | `DATABASE_URL` or `HARNESS_DATA_DIR` | `/healthz` |
| Doc Parser | 5001 | | Stateless | `/ready` |
| Mail | 3000 | `MAIL_ORIGIN` | `DATABASE_URL`, or the folder `data/mail.postgres` | Root page |

Override the default port with `PORT` (or `OFFICE_PORT` for Office's container). Each [SDK page](/sdks/) links to its complete list of environment variables.

## Database settings

Where the table above says "or", the first is the address of a Postgres server. The second is the folder or file that the product uses without one.

These have the same name in Tables, Whiteboard, Harness, Kanban, CRM, Video, and Mail:

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Address of a Postgres server, such as `postgres://tables:password@db.example.com/tables` |
| `DATABASE_POOL` | Most connections of one copy to that server (default: `5`). Also in Access and Sites |
| `SQLITE_FILE` | Fills a new, empty database on that server from the SQLite file of an earlier version |
| `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | A bucket for large files. Only in Tables, Whiteboard, Harness, Video, and Office, and with `BLOBS=s3` in Sites |

Office has its own settings for connections: `OFFICE_DATABASE_POOLER` and `OFFICE_DATABASE_CONNECTIONS`.

[Data and backups](/integrate/data) says what each product needs, how to move from SQLite, and what to back up.

## Agent Kit settings

| Variable | Description |
| --- | --- |
| `KIT_ORIGIN` | Public URL of Kit (required) |
| `KIT_REFERENCE_KEYS` | Enables [cross-product links](/integrate/kit#link-things-across-products). Keep these keys safe—rotating them invalidates existing links |
| `KIT_MAX_IN_FLIGHT` | Maximum concurrent calls per organization (default: `64`) |

`KIT_MCP` is configured on Harness to point it at Kit's MCP URL.
