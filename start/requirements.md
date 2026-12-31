# Requirements

To try Agent Kit locally, a laptop with Node, pnpm, and Git is all you need. Docker is only required for two products (Office and Doc Parser).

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

Disk figures were measured on macOS. Memory numbers are recommendations—less may work.

## Runtime and storage by product

| Product | Runtime | Storage | Needs Docker |
| --- | --- | --- | --- |
| Access, Sites | Node | Local SQLite directory, or Postgres | No |
| Tables, Whiteboard, Kanban, CRM, Video, Harness, Mail | Node | SQLite | No |
| Brain, Memory | Node | Embedded Postgres directory, or your own Postgres | No |
| Office | Bun | Postgres 16 | Locally, for the database |
| Doc Parser | Python (in Docker) | Stateless | Yes |
| Agent Kit | Node | Stateless | No |

See [Settings and ports](/reference/settings) for each product's URL and port.

## Hosting on a server

- A domain with TLS certificates for each product. A reverse proxy like Caddy handles certificates automatically.
- A second domain for Sites, if you run it.
- Off-server storage for backups.

See [Deploy to a server](/integrate/deploy) for step-by-step instructions. Cloud chat apps like Claude and ChatGPT require a public `https` URL. Local tools like Claude Code and Codex can connect to `localhost` directly.

Next: [set up with an agent](./set-up), or [run the demo](./quick-start).
