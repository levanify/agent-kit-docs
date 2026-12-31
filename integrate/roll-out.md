# Roll out to a team

Start small, and expand to more people and products once the first workflow proves useful. Every stage delivers value on its own.

## 1. One team, two products

Pick a recurring workflow your team already does every week, along with the two products that support it—Tables and Office are a strong starting point for most teams. [Set them up locally](/start/set-up) and run through the workflow yourself with Claude or Codex.

Move on to a server once the output is good enough to send to a colleague.

## 2. Move to a server

[Deploy Access, Kit, and those two products to a server](./deploy). Before inviting anyone else, verify three things:

1. Restore [a backup](./data#backups) from scratch.
2. Sign in as a second user, share an item, and revoke sharing.
3. Remove that user in Access and confirm they lose access everywhere within a minute.

The server starts fresh—items you created on your local machine won't transfer automatically. This is also the moment to [choose where the data goes](./data), because changing it later is hard.

## 3. Onboard your team

Create your organization in Access and invite teammates by email (or connect your company's SSO). Set up groups for teams that share access, such as **Finance**.

In Access, open your organization and go to **Products** to configure which scopes agents can use:

| Permit | What agents can do |
| --- | --- |
| `read` | Look up and read data |
| `read`, `write` | Create and modify items |
| `read`, `write`, `publish` | Publish a site publicly (if the user also approves publishing) |

Start with `read` anywhere an accidental write would be costly.

## 4. Connect their assistants

Have everyone add [Kit's single MCP address](./kit#connect-a-chat-app) to whichever assistant they already use. They sign in once and pick what it can access. Two teammates can even use completely different assistants on the same table.

Make sure everyone knows three things:

- Anything you create is private until you share it (except in Kanban and CRM, where your whole organization sees it by default).
- An agent only sees what you can see—nothing more.
- You can inspect or revoke any assistant's access anytime under **Your agents** in Access.

## 5. Monitor and expand

After the first week, check **Agent actions** under your organization in Access to see what agents ran, for whom, and whether calls succeeded. A spike in rejected calls usually points to a missing permit or an unshared item. If nobody is using a product, turn it off.

Adding the next product takes one command and a [permit](./kit#start-it). Nobody needs to reconnect their assistant—except for personal products like Memory.

## Leaving Agent Kit

All of your work stays in standard files and databases on your own servers. Office exports standard Excel, Word, and PowerPoint files, and Tables exports CSV and Excel. The databases are Postgres, and SQLite in Access and Sites if you chose no server. Tools for Postgres can open what is on a Postgres server. Revoke permits in Access, and agents lose access immediately.
