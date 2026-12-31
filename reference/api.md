# HTTP and MCP in short

What is the same everywhere, and where products differ. [The lists for each SDK](/reference/sdks/) have every address and tool.

## Sending a request

```sh
curl http://localhost:4500/v1/bases -H "Authorization: Bearer $KEY"
```

The key is one of these:

| | From | Lasts |
| --- | --- | --- |
| A pass | `people.passes.get(person, resource)` in your app | Ten minutes |
| A token | An agent that signed in by itself | It renews itself |
| A key, `aak_…` | **Your agents** in Access | Until somebody removes it |
| An agent key, `me_…` | A product with an owner key | As long as the owner key |

## Changing something that others change too

Read first, and send what you read with the change. If somebody changed the same thing since, the product refuses. Read again, then decide again.

| | Send with a change | So that a repeat is done once |
| --- | --- | --- |
| Tables | `revision` | `operationKey` over HTTP, `changeId` in tools |
| Whiteboard | `revision` | `changeId` |
| Office | `baseRevision`, `request` and `seen` | `changeId`, always |
| Sites | `base_version` for files, `rev` for data | |
| Brain | | a stable `key` for each source |
| Kanban | `expectedRevision` | `requestId` |
| CRM | `version` | `key`, or the header `Idempotency-Key` |
| Video | `revision` | `operationKey` |

## Trying again after a lost answer

Send the same request with the same key, and it is done once. Use a new key for a new change. Where there is no key, look at the current state first.

## Calling an MCP tool without a library

One request is enough. No session is needed:

```sh
curl http://localhost:4500/mcp -H "Authorization: Bearer $KEY" \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc": "2.0", "id": 1, "method": "tools/call",
       "params": {"name": "list_bases", "arguments": {}}}'
```

The result is in `result.structuredContent`. Some products answer with JSON, and others with one server-sent event, a line that begins with `data: `. Be ready for both.

## Status codes

| | |
| --- | --- |
| 400 | Something in the request is wrong. The message says what |
| 401 | No key, or it is no longer good |
| 403 | This agent may not do that |
| 404 | It is not there, **or not shared with this person** |
| 409 | Somebody changed it first |
| 429 | Too much at once. Wait and try again |

Refusals also have a short word for code, `refused` or `code`. The message is for people, and may change.
