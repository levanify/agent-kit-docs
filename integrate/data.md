# Data and backups

Each product keeps its own data. On your own computer you don't have to set anything up: the database is built into the product. On a server, you can give each product a database on a Postgres server instead.

Office always needs a Postgres server. Kit and Doc Parser store nothing.

## What each product needs {#by-product}

| Product | Without settings | Setting for a Postgres server | Copies on one Postgres server | Large files |
| --- | --- | --- | --- | --- |
| Access | SQLite file in `DATA_DIR` | `DATABASE_URL` | Several | |
| Sites | SQLite file and files in `DATA_DIR` | `DATABASE_URL` | Several, if files are in S3 or Azure | `BLOBS` |
| Tables | Built-in Postgres | `DATABASE_URL` | **One** | `S3_BUCKET` |
| Whiteboard | Built-in Postgres | `DATABASE_URL` | **One** | `S3_BUCKET` |
| Harness | Built-in Postgres | `DATABASE_URL` | **One** | `S3_BUCKET` |
| Video | Built-in Postgres | `DATABASE_URL` | Several. Together they export one film at a time | `S3_BUCKET` |
| Kanban | Built-in Postgres | `DATABASE_URL` | Several | |
| CRM | Built-in Postgres | `DATABASE_URL` | Several | |
| Mail | Built-in Postgres | `DATABASE_URL` | Several, with the same `MAIL_KEY` | |
| Brain | Built-in Postgres | `AGENT_BRAIN_DB` | Several, if all reach the same original files | `AGENT_BRAIN_FILES` |
| Memory | Built-in Postgres | `AGENT_MEMORY_DATABASE_URL` | Several | |
| Office | Doesn't start | `OFFICE_DATABASE`, Postgres 16 | Not documented | Folder in `OFFICE_FILES`, or `S3_BUCKET` |

Run only one copy of Tables, Whiteboard, and Harness, also with a Postgres server, because they hold open work in memory. When you update Tables or Harness, stop the old copy before you start the new one.

## The built-in database

It is a folder on the disk of the product. It suits one computer or one small team.

- **Only one process can use the folder.** A second one is refused. Stop the product before you run a script on the same data, such as `pnpm member` in CRM.
- **It only grows.** The space of deleted records and files isn't used again. This doesn't happen with a Postgres server. If you delete many large files, use one, or keep the files [in a bucket](#files).
- **It needs memory.** Whiteboard takes about 120 MB more than with a Postgres server, and about 600 MB for a moment at the first start. Video takes 1 GB at the first start. In Tables, saving a file of 16 MB takes about 1 GB for a moment.

::: danger Don't share the folder between two containers on a Mac or on Windows
Docker Desktop doesn't pass on the lock for a folder of your computer. Two containers could then open the same database at once and destroy it. A Docker volume is safe.
:::

## Use a Postgres server

1. Make a database and a login for each product. The login must own its database:

   ```sql
   CREATE ROLE tables LOGIN PASSWORD '…';
   CREATE DATABASE tables OWNER tables;
   ```

   Some products need a little more:

   | Product | Also needed |
   | --- | --- |
   | Kanban, CRM, Office | `CREATEROLE` for the login: `CREATE ROLE kanban LOGIN CREATEROLE PASSWORD '…';` |
   | Brain, Memory | `CREATEROLE`, and the extension [pgvector](https://github.com/pgvector/pgvector). If the login may not add it, an administrator runs `CREATE EXTENSION vector;` once in the database. Memory needs Postgres 16 or later |

2. Give the product the address, with the setting from [the table above](#by-product):

   ```sh
   DATABASE_URL=postgres://tables:password@db.example.com/tables
   ```

3. For Tables, also set `LINK_SECRET` to at least 32 random characters. Links to shared views are made with it. Without it, the product keeps a file for this on its disk.

Start the product. It makes its own tables.

**Connections.** Each copy opens at most 5. To change this, set `DATABASE_POOL`, in Brain `AGENT_BRAIN_DB_POOL`, and in Memory `AGENT_MEMORY_DB_POOL`. A pooler such as PgBouncer in transaction mode can stand in between.

**What was tested.** The tests run on Postgres 18, those of Access on 17, and those of Office on 16. They use stand-ins for PgBouncer and for the bucket, not the real ones. Try yours before you rely on it.

[Office](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/run-it.md) comes with its own Postgres in Docker. If you use another one:

- Give each Office a Postgres server of its own.
- `OFFICE_DATABASE` is the direct address, usually with port 5432. Office always needs it, also when a pooler stands in between.
- `OFFICE_DATABASE_POOLER` is the address of a pooler in transaction mode, if you have one. Leave the password out.
- `OFFICE_DATABASE_CONNECTIONS` is how many connections it opens at most: 21 if you don't set it, and at least 5. While a new version takes over from an old one, both have theirs, so the database needs room for twice the number.

## Keep large files in S3-compatible storage {#files}

Tables, Whiteboard, Video, and Harness keep files in their database, and Office keeps them in a folder, unless you set a bucket, for example at Cloudflare R2 or Amazon S3:

```sh
S3_BUCKET=agent-tables
# The address of the service, without the name of the bucket.
S3_ENDPOINT=https://storage.example.com
# Without it: auto, which is right for Cloudflare R2.
S3_REGION=auto
AWS_ACCESS_KEY_ID=…
AWS_SECRET_ACCESS_KEY=…
```

| Product | What goes into the bucket | Without a bucket |
| --- | --- | --- |
| Tables | Files in records. Those from before stay in the database | `MAX_FILE_MB` can be 200 at most, instead of 500 |
| Whiteboard | The contents of boards | |
| Video | Media and finished films | At most 200 MB for a film |
| Harness | Images | |
| Office | All files, and the record of what was taken away | Both are in folders |

For **Office**, give each installation a bucket of its own, and set `OWNER_KEY` if you are the only user. Files are not copied over when you change from a folder to a bucket. The [guide](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/run-it.md#files-in-a-bucket) says how to do it yourself.

Two products use other settings:

- **Sites** needs `BLOBS=s3` as well, or `BLOBS=azure` with [the Azure settings](https://github.com/levanify/agent-sites-sdk/blob/main/docs/self-hosting.md#settings).
- **Brain** takes `AGENT_BRAIN_FILES=s3://bucket/folder` for the original files, and `AGENT_BRAIN_S3_ENDPOINT` for storage that isn't Amazon's.

## Back up {#backups}

Make a backup every day, and always before an upgrade. Many releases change the database when they start, and the older version can't open it after that.

| Where the data is | How to copy it |
| --- | --- |
| Built-in database | Stop the product, then copy its folder. A copy made while it runs can be broken. CRM also has `pnpm backup FILE` |
| Postgres server | Use `pg_dump`, or the backups of your provider. The product can go on running |
| Access with SQLite | `sqlite3 agent-access.db ".backup backup.db"`. Copying the file alone can miss the last changes |
| Sites with SQLite | Stop it, then copy all of `DATA_DIR` |
| Office in its container | `./backup.sh`. It copies the database and the files, and Office goes on running. It only works with a folder |
| Office with a bucket | Use the backups of your database. Keep a copy of the bucket for as long as you keep those |

If files are in a bucket or in a folder of their own, copy the **database first and the files second**. Then every file that the database names is in the copy.

Keep these keys too, in another place than the backups:

| Product | Key | Without it |
| --- | --- | --- |
| Access | `MASTER_KEY` | Everybody has to sign in again, after a repair by hand in the database |
| Sites | `MASTER_KEY` | Secrets for data sources have to be entered again |
| Harness | `HARNESS_MASTER_KEY` | Nobody can read the stored model keys |
| Mail | `MAIL_KEY` | Nobody can read the data |
| Tables | `LINK_SECRET`, or the file ending in `.key` beside the database | Links to shared views can't be copied again |
| Kit | `KIT_REFERENCE_KEYS` | Links between products stop working |

Restore a backup once on another computer before you rely on it.

## Move from SQLite to Postgres {#from-sqlite}

Tables before 0.10, Whiteboard before 0.8, Harness before 0.5, Mail before 0.2, and Kanban, CRM, and Video before 0.4 kept their data in a SQLite file. The new version moves it by itself when it starts for the first time.

1. **Decide where the data should go**: into the built-in database, or to a Postgres server. The move to a server starts from the old SQLite file. We have no command that takes a built-in database to a server later.
2. Stop the product. Copy the SQLite file, together with the files ending in `-wal` and `-shm` if they are there. Have free disk space for twice the size of the file.
3. **For the built-in database**, keep your settings as they are. **For a server**, set `DATABASE_URL` to an empty database and `SQLITE_FILE` to the old file.
4. Start the new version. A large file takes a while.
5. Check that everything is there.

The built-in database is then in a folder beside the old file:

| Product | Old file, unless you chose another | New folder |
| --- | --- | --- |
| Tables | `tables.db` | `tables.db.postgres` |
| Whiteboard | `whiteboard.db` | `whiteboard.db.postgres` |
| Harness | `harness.db` in `HARNESS_DATA_DIR` | `harness.db.postgres` |
| Kanban | `kanban.sqlite` | `kanban.sqlite.postgres` |
| CRM | `data/crm.sqlite` | `data/crm.sqlite.postgres` |
| Video | `data/video.sqlite` | `data/video.sqlite.postgres` |
| Mail | `data/mail.sqlite` | `data/mail.sqlite.postgres` |

The product compares every row. If one differs, it stops and says so, and the next start tries again. The old file is only read, and nothing new is written to it. You can delete it once all is well. For Mail, do delete it: it still holds the encrypted access to mailboxes, also of those that you disconnect later.

**Access and Sites don't move by themselves.** They stay on SQLite until you set `DATABASE_URL`, and then they start empty. Sites can [move one site at a time](https://github.com/levanify/agent-sites-sdk/blob/main/docs/self-hosting.md#moving-a-site). For Access no way is documented, so choose Postgres at the start if you will want several copies.

Brain, Memory, and Office already used Postgres. Nothing moves there.

## Go back to the version before {#go-back}

| Product | How |
| --- | --- |
| From Access 0.5 to 0.4 | Start the old version with the same database. **The security fault that 0.5.1 repairs is then back** |
| From Tables 0.11, Whiteboard 0.9, Sites 0.7, Kanban 0.5, CRM 0.5, Brain 0.7, Memory 0.11, Mail 0.3, or Harness 0.6 to the version before | Stop the new version, and start the old one with the same data. What is stored has the same form in both |
| From Video 0.5 to 0.4 | 0.4 refuses the database. Restore your backup, or keep the work with the steps in the [release notes of 0.5.0](https://github.com/levanify/agent-video-sdk/releases) |
| From a version that [moved from SQLite](#from-sqlite) to one before that | Stop the new version, and start the old one with the old SQLite file. **It doesn't have what was changed since the move** |
| From Access 0.4 to 0.3, Brain 0.6 to 0.5, Memory 0.10 to 0.9, or Sites 0.6 to 0.5 | The old version should still open the data. That was not tried, so keep a backup |
| Kit | Install the older version. It stores nothing |
| From Office 0.5 to 0.4 | Start the old version with the same database and files. In its container, as in the next line |
| Office in its container | Run `./start.sh` in the folder of the version before. This works for one version back |

In all other cases, restore the backup that you made before the upgrade.

Next: [the order of an upgrade](/project/releases#upgrade).
