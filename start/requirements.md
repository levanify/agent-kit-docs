# Requirements

To try Agent Kit locally, a laptop with Node, pnpm, and Git is all you need. Docker is only required for two products (Office and Doc Parser). You don't have to install a database.

## Local machine

| Requirement | Why | Verify |
| --- | --- | --- |
| macOS, Linux, or Windows with WSL | Native Windows without WSL hasn't been tested | |
| [Node](https://nodejs.org) 26 | Runs every product except Office | `node --version` |
| [pnpm](https://pnpm.io) 10 | Installs packages | `pnpm --version` |
| Git | Clones the product repositories | `git --version` |
| [Docker](https://www.docker.com) (running) | Required for Office's database and Doc Parser | `docker info` |

Node 26 doesn't include pnpm, so install it once globally:

```sh
npm install --global pnpm@10.11.1
```

Office runs on [Bun](https://bun.sh), which the demo and setup script install automatically—you don't need to install it yourself.

You don't need an account with us or an AI model key to get started. Adding a model key enables chat in Harness and automatic extraction in Brain and Memory.

## Disk space and memory

| Setup | Free disk space | Available RAM |
| --- | --- | --- |
| Access, Kit, and two or three products | ~1.5 GB | 2 GB |
| All products except Doc Parser | ~5 GB, plus Office's Docker images | 4 GB |
| With Doc Parser | Several GB more for its ML models | +8 GB |

Disk figures were measured on macOS with the demo. Memory numbers are recommendations—less may work. Products with a [built-in Postgres](/integrate/data#the-built-in-database) can need more for a moment, for example at the first start.

## Runtime and storage by product

| Product | Runtime | Database on your own computer | Needs Docker |
| --- | --- | --- | --- |
| Access, Sites | Node | SQLite file | No |
| Tables, Whiteboard, Kanban, CRM, Harness, Mail | Node | Built-in Postgres | No |
| Video | Node, FFmpeg, and Chromium | Built-in Postgres | No |
| Brain, Memory | Node | Built-in Postgres | No |
| Office | Bun | Postgres 16 | Locally, for the database |
| Doc Parser | Python (in Docker) | Stateless | Yes |
| Agent Kit | Node | Stateless | No |

Every product except Office works without a database server. All of them can use one: see [Data and backups](/integrate/data#by-product). [Settings and ports](/reference/settings) has each product's URL and port.

The demo and the setup program install [the releases before these](/project/releases#the-demo). There, Tables, Whiteboard, Kanban, CRM, Video, and Harness still use a SQLite file.

## Hosting on a server

- A domain with TLS certificates for each product. A reverse proxy like Caddy handles certificates automatically.
- A second domain for Sites, if you run it.
- A Postgres server, if you want several copies of a product or have many people. It's optional, except for Office, which brings its own in Docker.
- S3-compatible storage for large files, also optional.
- A place for backups away from the server.

See [Deploy to a server](/integrate/deploy) for step-by-step instructions. Cloud chat apps like Claude and ChatGPT require a public `https` URL. Local tools like Claude Code and Codex can connect to `localhost` directly.

Next: [set up with an agent](./set-up), or [run the demo](./quick-start).
