# What you need

For a first try, a laptop with Node, pnpm and Git is enough. Docker is only for two of the products.

## On your computer

| | Why | Check it |
| --- | --- | --- |
| macOS, Linux, or Windows with WSL | Nothing was tried on Windows itself | |
| [Node](https://nodejs.org) 26 | Runs everything but Office | `node --version` |
| [pnpm](https://pnpm.io) 10 | Installs the packages | `pnpm --version` |
| Git | Gets the products | `git --version` |
| [Docker](https://www.docker.com), running | Office's database, and Doc Parser | `docker info` |

Node 26 comes without pnpm. Install it once:

```sh
npm install --global pnpm@10.11.1
```

Office itself runs on [Bun](https://bun.sh). The demo and the setup program bring it, so you do not install it.

You need no account with us, and no key for a model. A key adds the chat in Harness, and helps Brain and Memory to sort what they are given.

## Space and memory

| You run | Free disk | Free memory |
| --- | --- | --- |
| Access, Kit and two or three products | about 1.5 GB | 2 GB |
| All products without Doc Parser | about 5 GB, and Office's images | 4 GB |
| With Doc Parser | several gigabytes more, for its models | 8 GB more |

The disk space was measured on a Mac. The memory is what we suggest, and not a limit.

## Which product needs what

| | Runs on | Keeps its data in | Needs Docker |
| --- | --- | --- | --- |
| Access, Sites | Node | a folder with SQLite, or Postgres | no |
| Tables, Whiteboard, Kanban, CRM, Video, Harness, Mail | Node | SQLite | no |
| Brain, Memory | Node | a folder with a built-in Postgres, or your own Postgres | no |
| Office | Bun | Postgres 16 | on your computer, for the database |
| Doc Parser | Python, in its container | nothing | yes |
| Agent Kit | Node | nothing | no |

[Settings and ports](/reference/settings) has the address and the port of each one.

## On a server

- A domain, with a certificate for each product. A proxy such as Caddy gets them by itself.
- A second domain for Sites, if you use it.
- A place for backups that is not the same server.

[Put it on a server](/integrate/deploy) has the steps. Claude, ChatGPT and other apps that run in the cloud can only reach an address that is public and has `https`. Claude Code and Codex on your computer also reach `localhost`.

Next: [let your agent set it up](./set-up), or [run the demo](./quick-start).
