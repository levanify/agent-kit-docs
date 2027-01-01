# HTTP and MCP basics

Here's what stays consistent across every product—and where individual SDKs differ. For every endpoint and tool name, browse the [full SDK reference](/reference/sdks/).

## Authenticating requests

```sh
curl http://localhost:4500/v1/bases -H "Authorization: Bearer $KEY"
```

`$KEY` can be any of the following:

| Credential | Where it comes from | Lifetime |
| --- | --- | --- |
| Pass | `people.passes.get(person, resource)` in your app | 10 minutes |
| OAuth token | An agent that signed in interactively | Auto-refreshes |
| Access API key (`aak_…`) | **Your agents** in Access | Until revoked |
| Agent key (`me_…`) | A standalone product using an owner key | Matches the owner key |

## Handling concurrent edits

Most products use optimistic concurrency: read the current item first, then include its revision token from the table below when writing. If someone else edited the item in the meantime, the server rejects your write with `409` so you can re-read and decide how to proceed.

| Product | Concurrency token | Idempotency key |
| --- | --- | --- |
| Tables | `revision` | `operationKey` over HTTP, `changeId` in tools |
| Whiteboard | `revision` | `changeId` |
| Office | `baseRevision`, `request`, and `seen` | `changeId` (required) |
| Sites | `base_version` (files), `rev` (data) | |
| Brain | | Stable `key` per source |
| Kanban | `expectedRevision` | `requestId` |
| CRM | `version` | `key` or `Idempotency-Key` header |
| Video | `revision` | `operationKey` |

## Retrying after a lost response {#trying-again-after-a-lost-answer}

Resend the exact same request with the same idempotency key to guarantee the change is applied at most once. Always generate a fresh key for a new change. For products without idempotency keys, inspect the current state before retrying.

## Calling an MCP tool with curl

Products support stateless single-request MCP calls—no session handshake required:

```sh
curl http://localhost:4500/mcp -H "Authorization: Bearer $KEY" \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc": "2.0", "id": 1, "method": "tools/call",
       "params": {"name": "list_bases", "arguments": {}}}'
```

Read the tool output from `result.structuredContent`. Some products reply with plain JSON while others return a single Server-Sent Event line beginning with `data: `—your client should handle both.

## HTTP status codes

| Code | Meaning |
| --- | --- |
| `400` | Invalid request—check the error message for details |
| `401` | Missing, invalid, or expired credentials |
| `403` | Authenticated, but this user or agent lacks permission |
| `404` | Item doesn't exist, **or isn't shared with this user** |
| `409` | Conflict—someone else modified the item first |
| `429` | Rate limit reached—back off and retry |
| `503` | The server can't answer now: it is stopping, or something that it needs doesn't answer |

Error responses also include a stable machine-readable code (`refused` or `code`). Human-readable messages are intended for display and may change over time.

## When a server stops {#when-a-server-stops}

A product that is stopped or updated finishes what it has begun. What takes too long gets `503`, and the code says whether you may simply try again:

| Code | What happened | What to do |
| --- | --- | --- |
| `closed` | The request came too late, and nothing of it was done | Send it again in a moment |
| `stopped` | It had begun and was cut off. **It may have been saved** | Send it again with the same idempotency key, or look first |

An agent that waits for a tool usually gets the same as the result of its call. Some products, among them Office and Harness, don't use these codes yet. So treat every `503` after a write like [a lost response](#trying-again-after-a-lost-answer), unless the code is `closed`.
