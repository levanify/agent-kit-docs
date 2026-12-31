# Put it on a server

::: warning Early software
These SDKs have not had much use in production. Have a person review the security before strangers use them, and restore a backup once before you rely on it.
:::

## The plan

1. A domain, with one name below it for each part: `access.example.com`, `kit.example.com`, `tables.example.com`, and so on.
2. A second domain for Sites, such as `example-sites.com`. Sites are pages that agents write. On a separate domain they cannot act as your products.
3. A proxy with certificates in front, such as Caddy.
4. Each product in its container, on `127.0.0.1` only.

## 1. Access

```sh
# agent-access-sdk/.env
NODE_ENV=production
APP_ORIGIN=https://access.example.com
MASTER_KEY=…      # openssl rand -base64 32. Keep a copy somewhere else
OWNER_KEY=…       # openssl rand -hex 24
TRUST_PROXY=1     # only behind a proxy that sets X-Forwarded-For
```

```sh
docker compose up --detach
```

Google, company accounts, email and backups: [Run it](https://github.com/levanify/agent-access-sdk/blob/main/docs/self-hosting.md).

## 2. Each product

```sh
pnpm agent-access connect tables --server https://access.example.com \
  --url https://tables.example.com --out tables.env
```

Start the product with that file, and with [its own address](/reference/settings#each-product). The page of each SDK links to its guide for servers.

## 3. Kit

Connect it in the same way and [say who may use what](./kit). The [installation guide](https://github.com/levanify/agent-kit/blob/main/docs/installation.md) has the rest.

## 4. The proxy

A `Caddyfile`:

```txt
access.example.com { reverse_proxy localhost:8788 }
kit.example.com    { reverse_proxy localhost:4600 }
tables.example.com { reverse_proxy localhost:4500 }
```

One line for each product, with [its port](/reference/settings#each-product). Sites needs a certificate for all names below its second domain. Its [guide](https://github.com/levanify/agent-sites-sdk/blob/main/docs/self-hosting.md) has the lines.

If agents should only come in through Kit, keep `/mcp` of the products private.

## What each one needs

| | Data | More than one server |
| --- | --- | --- |
| Kit | none | yes |
| Access | SQLite, or Postgres | yes, with Postgres |
| Tables, Whiteboard, Kanban, CRM, Video | SQLite | no |
| Office | Postgres 16. Plan for 4 GB of memory, and 2 GB for each of two helpers | not described |
| Sites | SQLite or Postgres; disk, S3 or Azure | yes, with Postgres and S3 or Azure |
| Brain, Memory | built in, or Postgres with `vector` | yes, with Postgres |
| Harness | SQLite. Each running conversation is a program | no |
| Doc Parser | nothing kept. About 8 GB of memory | add workers |

## Checklist

- [ ] Every address is `https`, and each product's own address is exactly what people type
- [ ] No port of a product is open to the network, only the proxy
- [ ] Doc Parser is not on the internet at all. It has one key for everybody
- [ ] `MASTER_KEY`, `HARNESS_MASTER_KEY`, `KIT_REFERENCE_KEYS` and the secrets of the products are kept somewhere safe
- [ ] Backups run, and you restored one
- [ ] You signed in as a second person, shared something, and took it back
- [ ] You removed somebody in Access, and a minute later they were out
- [ ] `POST /mcp` on Kit without a token answers 401
