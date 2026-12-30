---
title: Agent Kit architecture
description: Follow a tool call from Claude, ChatGPT or Codex through Agent Kit, Access and the product SDKs. Trace panels, model handoffs, storage and safe edits.
---

<script setup>
import { withBase } from 'vitepress'
</script>

# Agent Kit architecture

::: tip Release update
The original review and plan capture the baseline before implementation. Follow the [managed architecture](/integrate/managed) for the current call path, [Mail review](/sdks/mail) for the new standalone beta and [release matrix](/project/releases) for version pins.
:::


<a :href="withBase('/plan/agent-kit-design-review.html')" target="_blank" rel="noopener"><strong>Read the architecture review and migration design ↗</strong></a> · [Implementation plan](./implementation)

Suppose you add a row in Claude, then ask Codex to open the same table. What travels between the apps? The table’s ID is enough to find it again. Tables owns the rows and their history. Each app needs its own permission to read them.

This guide follows that row from discovery to storage. Use the diagrams to locate a boundary, then follow the source links to the code that enforces it. The links pin the revisions examined here, including **Agent Kit 0.1.0-beta.4**. The [demo’s pinned SDKs](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/sdks.ts) can differ.

For the latest **Kanban and CRM** reviews, jump to [the two new SDKs](#kanban-and-crm). The [implementation plan](./implementation) distinguishes the current seven-product gateway from the proposed nine-product deployment.

## The system in three views

<figure class="kit-figure">
  <figcaption><span>C4 · 01</span> System context</figcaption>
  <div tabindex="0" role="region" aria-label="System context diagram">
    <img src="./architecture/context.svg" alt="A person edits through a chat host or a product’s web UI. Both paths reach the product that owns the work." />
  </div>
  <p>A person edits through a chat host or a product’s web UI. Both paths reach the product that owns the work.</p>
</figure>

**Agent Kit** has two meanings in these repositories. The SDK collection lets you assemble an app. The [agent-kit repository](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/README.md) runs a specific service, an MCP gateway. MCP, the Model Context Protocol, lets a host discover tools, call them and read resources such as a panel’s HTML. The gateway accepts MCP from a client and makes smaller MCP requests to selected products.

The [demo overview](./how-it-fits) describes nine SDKs. Six are user-facing products. Access, Harness and Doc Parser provide supporting services. The gateway adds **Video** to the six products. Only the seven products appear in its [catalog](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts#L42). Access is required for this gateway. Harness and Doc Parser are optional.

<figure class="kit-figure">
  <figcaption><span>C4 · 02</span> Containers and data ownership</figcaption>
  <div tabindex="0" role="region" aria-label="Containers and data ownership diagram">
    <img src="./architecture/containers.svg" alt="Follow the left lane for an external app. A self-hosted chat can instead call products directly or use Kit. The two routes are alternatives." />
  </div>
  <p>Follow the left lane for an external app. A self-hosted chat can instead call products directly or use Kit. The two routes are alternatives.</p>
</figure>

| What should survive a restart? | Where to look |
| --- | --- |
| An external chat and its messages | The host. Kit has no transcript API. |
| A conversation in your own app | Harness’s durable event log and session bindings |
| A connection, consent or group change | Access’s directory, projects and connection records |
| A workbook, row, draft, board, timeline, source or fact | The product’s own store and access rules |
| A cached tool description | Disposable Kit process memory. Discovery can rebuild it. |

An SDK can expose more than one interface. For instance, the Tables action for saving a batch backs both HTTP and MCP. The React app can use product APIs while the agent calls a tool. The shared part is the domain operation and its permission checks. A tool description, an embedded panel and the full web editor are separate interfaces.

<figure class="kit-figure">
  <figcaption><span>C4 · 03</span> Inside the gateway</figcaption>
  <div tabindex="0" role="region" aria-label="Inside the gateway diagram">
    <img src="./architecture/gateway.svg" alt="The request handlers share a product session. The home resource is local. The lower row shows supporting components, not mandatory hops." />
  </div>
  <p>The request handlers share a product session. The home resource is local. The lower row shows supporting components, not mandatory hops.</p>
</figure>

Read the gateway in this order.

1. [main.ts](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/main.ts) starts the HTTP service. [gateway](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts#L214) validates origins and product endpoints, creates an Access client and allocates the metadata cache once.
2. Each authorized POST gets a new [MCP server](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts#L76), a [productSession](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts#L208) and a Web Standard Streamable HTTP transport. The session ID generator is disabled. The server closes in a `finally` block. Here “session” groups functions for a request.
3. [contractOf](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/contract.ts#L30) translates product metadata into routing rules. [publicTools](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts#L370) adapts the tools for the host. [rpc](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts#L134) posts JSON-RPC to the configured resource, accepts JSON or a server-sent event (SSE) stream and validates the reply.
4. [views.ts](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/views.ts) owns Home and display hints. [apps/index.ts](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/index.ts) assembles four panels from a shared bridge, layout and product scripts. Other panels arrive from their product server.

## Claude, ChatGPT and Codex

The **host** manages login, offers tools to its model and decides whether to render an MCP App. The **model** can propose a call. The **product** decides what the authenticated caller can do. Installing a plugin provides a route to a service. File permissions come from the product.

| Surface | How it reaches Kit | What to check |
| --- | --- | --- |
| Claude Desktop or Claude Code | Use the remote connector where supported, or the generated Claude plugin for compatible clients. Its `.mcp.json` uses `http`. | Verify OAuth and tool discovery in the selected client. A CLI result says nothing about Desktop panel rendering. |
| ChatGPT | Where custom MCP apps are enabled, register the reachable HTTPS `/mcp` endpoint under the workspace’s app policy. | Check account and workspace availability, consent, allowed actions and panel support separately. Kit supplies OpenAI UI hints. |
| Codex app | Add a remote MCP server or install the generated marketplace package. Its `mcp.json` specifies `streamable-http`. | Check the selected organization, discover `kit_home` and open an existing item. Test panel actions separately from model calls. |
| Your own chat | Use Harness with the appropriate provider adapter, credentials and allowed MCP servers. | Model selection, approvals, replay and native session reuse live in Harness. |

[The plugin generator](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/scripts/plugins.ts) writes manifests, server URLs and a resume-work skill. Run `pnpm plugins https://kit.example.com/mcp` in the gateway checkout with your address. It generates Claude and Codex packaging. ChatGPT’s [custom app administration](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) is a separate setup path. A cloud client must be able to reach the server. See [direct connections](./agents) for connecting to individual products.

**Evidence boundary.** The gateway [README](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/README.md) reports Chrome panel automation and leaves real desktop acceptance open. This is a source walkthrough. Host versions can differ in tool visibility, approval UI, placement and support for messages. To test a particular app, follow the [desktop checklist](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/office-pilot.md) and record the build, account surface, discovery result, manual edit and cross-client reopen. A tools-only host can still read and edit through MCP.

### What a second app actually sees

1. Claude calls `tables_read_base`, then `tables_read_records`, and saves an edit. Tables commits a new revision.
2. Codex signs in to the same organization with access to Tables. It can use `kit_home` or an existing base ID. It reads the current data and history with **its own** credentials.
3. If the agent needs the reason for a change, it can read the edit summary or a deliberately shared source. A previous chat’s reasoning and unsaved inputs stay in that client. Import an external file into a product before expecting Kit to find it.

## Access and delegation

A **project** identifies a service to Access. A **connection** records what a person allowed an agent to do. A **pass** is a temporary credential for one target. A **principal** identifies a person, membership or group used in a grant. The product still has its own roles on individual objects.

[createAgents](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/client/src/agents.ts) serves protected-resource metadata and challenges an unauthenticated MCP request with HTTP 401. The host discovers Access, signs the person in and obtains authorization for Kit. The selected organization, scopes and product choices matter on every later request. Project secrets stay server-side.

### Browser sessions and agent tokens

For a product’s browser UI, [agentAccess](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/client/src/people.ts#L95) composes a People interface with separate browser and agent methods. [createSignIn](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/client/src/sign-in.ts#L42) starts an OpenID Connect code flow with state, nonce and a PKCE challenge. The callback checks the sealed attempt, redeems the code and creates a sealed session tied to the person’s sign-out time. Browser requests use `who`. Agent requests use `agent` and a bearer token. A valid browser session by itself does not authorize a separate MCP client.

The client package calls [Access operations](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/api.ts) through [connectAccess](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/client/src/access.ts#L98). Change how a product integrates with identity in the client or product adapter. Change organization membership and delegation rules in the Access core. Both can affect several services, so test a signed-in browser and an agent separately.

### A delegated tool call

<figure class="kit-figure">
  <figcaption><span>Sequence · 04</span> An edit after sign-in</figcaption>
  <div tabindex="0" role="region" aria-label="An edit after sign-in diagram">
    <img src="./architecture/pass.svg" alt="Time runs downward. This trace assumes Kit knows the tool contract. On a cold call it can ask Tables for tools/list before forwarding the edit." />
  </div>
  <p>Time runs downward. This trace assumes Kit knows the tool contract. On a cold call it can ask Tables for tools/list before forwarding the edit.</p>
</figure>

The key checks occur in [permitted](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/directory/connections.ts#L385), [delegate](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/directory/connections.ts#L409) and [delegatedAgent](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/directory/connections.ts#L430).

- Kit accepts an authenticated organization connection with `read`. An explicit foreign browser Origin fails. The configured target URL comes from the operator.
- Access checks the configured gateway, source connection, target selection and grants. Effective scopes are the intersection of current connection scopes, target scopes and policy scopes matching the caller’s principals. A usable delegation needs `read`.
- Ordinary targets can be selected individually or through the future-products wildcard. A personal target requires a separate `private:<target>` choice. Kit also checks the returned personal flag against its catalog. Memory needs both the Access personal designation and explicit consent.
- Access issues a **60-second** pass and stores hashes, connection ID, target, issued scopes and expiry. Kit sends the downstream token to Tables. Multiple downstream requests within one connection attempt can share that pass.
- At verification Access checks the target and expiry, runs the permission calculation again and intersects it with the original issued scopes. Revoking the connection can invalidate an unexpired pass. Newly granted scopes cannot widen an old pass. Tables then checks the base and the caller’s role.

### Try a permission decision

Predict each result, then expand it. Assume a valid Kit connection with read access unless stated otherwise.

<details class="kit-quiz"><summary>Write is allowed in Kit, but I can only view this base. Can I edit it?</summary>

No. A permitted tool can be listed and still fail on this base. Inspect the product role and field restrictions. Adding a gateway grant cannot turn a viewer into an editor.

</details>

<details class="kit-quiz"><summary>I selected every future product. Why is memory_recall missing?</summary>

The wildcard covers work products. Check the Memory project’s personal classification, matching policy and the connection’s explicit personal selection. Reconnect to change the selection.

</details>

<details class="kit-quiz"><summary>I removed the connection after the list loaded. Is a cached edit tool usable?</summary>

The tool may remain visible in the host. Kit checks the caller and obtains a pass again. Access also rechecks the source when the target verifies a pass. A cached description has no authority.

</details>

<details class="kit-quiz"><summary>Publish is enabled and expected_live is null. Is that a missing argument?</summary>

No. The gateway tests key presence. Sites accepts null for a first publication, then compares it with the actual live pointer. An omitted key fails earlier. A changed pointer requires another review.

</details>

## Discovery and routing

Think of `_meta.kit` as an opt-in contract on an existing MCP tool. A product can keep tools private to its own server by omitting it. Kit learns behavior from `tools/list` so it can avoid a second hand-maintained table of product actions.

### From one product to the host

The Tables [action catalog](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/actions.ts#L123) marks `list_bases` with `kit: { home: 'text' }`. Its [adapter](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/kit.ts) expands that declaration. Below are selected fields from the three stages, with an illustrative item.

```json
{
  "name": "list_bases",
  "annotations": { "readOnlyHint": true },
  "_meta": { "kit": { "v": 1, "home": { "search": "text" } } }
}
```

The host’s list contains `tables_list_bases`. Kit strips the private tool contract, preserves the relevant public schema and uses `text` when calling Tables for a Home search. The product supplies this kind of result metadata.

```json
{
  "_meta": { "kit": { "items": [{
    "id": "a_orders", "type": "base", "title": "Orders",
    "at": "2026-05-01T09:00:00Z",
    "open": { "tool": "read_base", "arguments": { "base": "a_orders" } }
  }] } }
}
```

[recent](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts#L411) changes the open action to `tables_read_base`. Home returns the summary as JSON text and `structuredContent`. It accepts a query up to 500 characters and forwards at most 200. It merges the authorized lists, orders by descending `at` then ID and keeps 30. This final sort can change product relevance order. Brain and Memory provide start buttons rather than mixing private facts or passages into recent work.

| Field on the tool | Consequence |
| --- | --- |
| `v: 1` | Unsupported or invalid contracts drop out. A nonempty list with none recognized produces `no contract`. |
| `scope` | Defaults to read with `readOnlyHint`, otherwise write. The hint independently controls whether a lost reply is described as safe to retry. |
| `panel` and `ui.visibility` | Model names get a product prefix. A panel alias keeps its plain name. App-only visibility suppresses the model name. |
| `requires` | Adds required keys to the model schema and enforces presence before dispatch. The product validates their values. |
| `home.search` and `start` | Name the list tool’s search parameter or supply a zero-argument launch button. |

[route](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts#L351) checks configured prefixes first. For a plain name it searches known panel contracts and can rediscover tools after a restart. The first matching owner wins. Avoid collisions when adding aliases. The call handler checks visibility, scope and required keys again. It treats an unknown or unavailable tool generically to avoid revealing hidden resources.

### What survives an outage

[collect](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts#L323) runs lookups concurrently with `Promise.allSettled`. A forbidden delegation can yield an empty result. A failed lookup can instead make the list partial. When every lookup rejects, collection throws. Home flags partial results and the discovery description can name missing products.

[createMemory](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/contract.ts#L70) holds two different maps. One accumulates contract facts by product and tool. The other keeps up to 500 serialized lists by organization, agent connection and product. Descriptions may contain organization-specific information. Only the matching connection can reuse its list after a fresh pass, and an explicit product denial blocks fallback. This cache is unrelated to the Memory SDK.

**Contributor implication.** Keep a tool’s meaning stable across connections. The contract map merges entries across lists. Replacing an action with a different meaning under the same name risks stale routing. Test an upgrade with a warm process as well as a restart.

## How a panel talks to chat

A tool can point to an HTML resource via `_meta.ui.resourceUri`. The URI is an MCP identifier, not a URL that the browser fetches directly. A compatible host reads it through MCP, embeds the result and brokers messages between the panel and server.

<figure class="kit-figure">
  <figcaption><span>Sequence · 05</span> Opening the Orders base</figcaption>
  <div tabindex="0" role="region" aria-label="Opening the Orders base diagram">
    <img src="./architecture/panel.svg" alt="One possible host order. Resource caching can remove a read. Each downstream call still passes through authorization. The final dashed arrow abbreviates the return path." />
  </div>
  <p>One possible host order. Resource caching can remove a read. Each downstream call still passes through authorization. The final dashed arrow abbreviates the return path.</p>
</figure>

| Panel owner | Resource prefix | Entry tools in Kit |
| --- | --- | --- |
| Gateway Home | `ui://kit/home-` | `kit_home` |
| Kit’s product scripts | `ui://kit/tables/`, `ui://kit/whiteboard/` | `tables_read_base`, `whiteboard_read_board` |
| Kit’s knowledge panels | `ui://kit/brain/`, `ui://kit/memory/` | `brain_search`, `brain_open`, `brain_related`, `memory_recall` |
| Product-provided panels | `ui://office/`, `ui://agent-sites/`, `ui://agent-video/` | `office_open`, `sites_preview_site`, `video_open_video` |

**Home has two different click paths.** [Search](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/workspace.html#L157) calls `kit_home` directly. Selecting an item builds a prompt with the open tool and arguments. Where supported, Home sends it to the host with `ui/message`. Otherwise it displays the prompt. A successful search alone does not prove the host can open the next panel.

**A panel has its own lifecycle.** The [bridge](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/bridge.js#L270) checks the parent window and JSON-RPC envelope, initializes capabilities, matches replies by ID, accepts tool input and result notifications and stops on teardown. Kit’s own HTML has content-derived URIs and declares empty connect and resource domain lists. Calls go through the host. For product views, Kit validates the configured prefix and returned URI. It suggests inline or fullscreen display. The host chooses placement.

**An edit can bypass another model turn.** The [Tables panel](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/tables.js#L12) calls `tables_edit_base` through the bridge. An Office panel can instead call plain `edit` because [Office marks that alias](https://github.com/levanify/agent-office-sdk/blob/a9d526341616369c76b7213223d7492321c19ead/packages/server/src/mcp/kit.ts). The distinction depends on the product declaration. Panel visibility is a presentation rule. Authorization still runs server-side.

**Keep the user’s draft separate.** [watch](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/bridge.js#L217) rechecks data and adapts polling to activity. A dirty editor can defer drawing while checking access. A request-specific refusal can leave the current view intact. On a read that suggests access has gone away, the bridge clears product data and can return unsaved text to its author. The `writable` metadata hint indicates pass scope only.

## Follow a write into Tables

Imagine a base called Orders with a table also called Orders, text field Name and number field Amount. After reading its schema, records and revision, a host could send the following illustrative JSON-RPC body to Kit.

```json
{
  "jsonrpc": "2.0",
  "id": 17,
  "method": "tools/call",
  "params": {
    "name": "tables_edit_base",
    "arguments": {
      "base": "a_orders",
      "revision": 12,
      "changeId": "order-tea-001",
      "says": "Added the tea order",
      "edits": [{
        "edit": "addRecords",
        "table": "Orders",
        "records": [{ "values": { "Name": "Tea", "Amount": 12 } }]
      }]
    }
  }
}
```

JSON-RPC `id` matches a reply to a request. `revision` says which state the caller read. The supplied `changeId` is one input to the stored identity of an edit. Two calls can reuse that external ID and still make two changes.

1. **Route.** Kit removes `tables_`, checks the contract and sends `edit_base` using the Tables pass. Inspect [CallToolRequestSchema](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts#L127) and the [Tables MCP adapter](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/mcp.ts).
2. **Validate.** The [action](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/actions.ts#L303) accepts a nonempty batch up to 1,000 edits and requires a history summary. The HTTP equivalent is `POST /v1/bases/:base/edits`. [save](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/actions.ts#L1129) supplies a change ID if absent. When you supply one, [ownId](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/action.ts#L30) derives the internal ID from the action name and normalized inputs, including your ID. It sorts object keys and omits the revision for edit batches.
3. **Plan.** [Bases](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/bases.ts#L530) evaluates edits against the current base and the caller’s permitted view. The engine produces changes at specific paths, called puts. The server checks file access, mentions and changes made since the requested revision.
4. **Compare.** If revision 13 touched an unrelated record, the edit based on 12 may still succeed at 14. If another edit overlaps the same paths, the `meet` check can return `changed_since`. Read again and reconcile. Merely replacing 12 with the latest number discards the protection.
5. **Commit.** Inside the [storage transaction](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/bases.ts#L757), a prior change for this base, author and **derived** change ID returns immediately. Otherwise the callback builds the change, advances the revision and persists it. The reply contains the revision, change ID of the saved history entry and IDs made by the batch. The server can reconstruct state from a snapshot and later changes.

### When the answer disappears

<figure class="kit-figure">
  <figcaption><span>Decision tree · 06</span> A write timed out</figcaption>
  <div tabindex="0" role="region" aria-label="A write timed out diagram">
    <img src="./architecture/retry.svg" alt="Use this after an ambiguous transport failure. A definite refusal needs correction or fresh authorization. A read can be repeated." />
  </div>
  <p>Use this after an ambiguous transport failure. A definite refusal needs correction or fresh authorization. A read can be repeated.</p>
</figure>

The [gateway handler](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts#L153) records when it is about to dispatch. Before that point its error text can say the tool did nothing. After dispatch, a timeout cannot establish whether a commit happened. Check the message as well as `_meta.kit.unconfirmed`. A product’s `isError` or a known invalid-request RPC code follows a different path.

The [panel edit helper](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/bridge.js#L184) fingerprints the tool name and parameters, generates a UUID and reuses it for an identical attempt until success. Changing the payload starts a different change. In a disposable Tables base, the original edit, its exact replay and a changed edit reusing the external ID produced revisions **1, 1, 2**. Compare CRM, where a different request under the same actor and key is rejected. If an outcome is unclear, inspect state and history before proposing another write.

| Symptom | First check |
| --- | --- |
| A product is missing | Configured endpoint, Access selection, scopes, `no contract`, partial list and whether the host cached discovery |
| A panel opens but is blank | Resource URI, host capability negotiation, initial tool result, access recheck and teardown |
| An edit appears twice | Compare the product’s replay rule, actor, action, original key and normalized inputs. |
| A panel gives up before the server | The shared bridge waits 30 seconds. The gateway’s normal product budget is 50 seconds. Discovery uses 5 seconds with a further second around collection. |
| A large call fails | Kit caps the incoming MCP body and downstream reply at 32 MiB. Check product and proxy limits too. |

## How the products differ

A common MCP shape makes calls portable. Each product determines its own unit of work, conflict rules and durable state. Use the following sections to choose the repository for a change.

### Office · documents, sheets and decks

[Office’s MCP door](https://github.com/levanify/agent-office-sdk/blob/a9d526341616369c76b7213223d7492321c19ead/packages/server/src/mcp/mcp-door.ts) presents actions over several file types. [Search metadata](https://github.com/levanify/agent-office-sdk/blob/a9d526341616369c76b7213223d7492321c19ead/packages/server/src/mcp/kit.ts) filters file types and deduplicates IDs before building Home items. The panel can use `fetch`, `edit` and `undo` by plain name. Start with `office_fetch` for history and current contents, then `office_open` for the view.

Trace a mutation through [perform](https://github.com/levanify/agent-office-sdk/blob/a9d526341616369c76b7213223d7492321c19ead/packages/server/src/actions/perform.ts) and [edit](https://github.com/levanify/agent-office-sdk/blob/a9d526341616369c76b7213223d7492321c19ead/packages/server/src/actions/edit.ts#L141). The action carries request identity, seen evidence and dependencies on prior reads. It resolves a main file or a draft, checks roles per edit and can require an exact revision. The file engine handles typed edits and intervening changes. The server has [Postgres storage](https://github.com/levanify/agent-office-sdk/blob/a9d526341616369c76b7213223d7492321c19ead/packages/server/src/store/db/postgres.ts), snapshots and change records. Preserve the read evidence when editing. Do not invent a Tables-style concurrency contract for a workbook.

For a spreadsheet-to-deck feature, read calculated values, create or edit the deck and reopen it. An incorrect formula belongs in the sheet engine. A missing file in Home may instead be a search filter or metadata mapping issue. See [Office’s code map](https://github.com/levanify/agent-office-sdk/blob/a9d526341616369c76b7213223d7492321c19ead/docs/codebase.md).

### Sites · a draft and a live pointer

`sites_get_site` identifies the current versions. Read the relevant files, edit against `base_version` and review with `sites_preview_site`. [Version storage](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/sites/versions.ts#L108) records a manifest and file entries and advances the draft. Node and Cloudflare targets implement [storage and platform ports](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/ports.ts). Committing files and publishing are separate operations.

Suppose draft 8 and live 6 were reviewed. After explicit approval, send these arguments to `sites_publish_site`.

```json
{ "site": "orders", "version": 8, "expected_draft": 8, "expected_live": 6 }
```

The [tool declaration](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/mcp/tools/sites.ts#L300) adds Kit’s three required arguments. Both projects need publish scope, the matching Access grant must allow it, Kit needs `KIT_SITES_PUBLISH=1` and the connection must consent. Sites checks the actor and [guards both pointers](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/sites/versions.ts#L284). If draft 9 arrived, stop and review again. Publishing an older version rolls back files. Application data is separate.

### Tables · a filtered view of a base

A base contains schema, records, views and workflows. [read_base](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/actions.ts#L180) returns structure. Use `read_records` for rows. A role can see only part of the base, so edits must preserve hidden values. When changing a field’s behavior, follow [engine changes](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/engine/src/change.ts), [visibility](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/engine/src/sight.ts), server validation and the UI together.

The server’s [missed events](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/bases.ts#L478) can ask a client to reload when replay might reveal hidden data. This product live-update path is independent of the polling Kit panel. Workflow effects have their own [automation code](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/automation.ts). A committed row alone does not prove an external effect completed.

### Whiteboard · what an edit touched

Use `whiteboard_read_board` and `whiteboard_edit_board` with the board ID, revision and edits. The [panel](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/whiteboard.js) combines an image preview with selectable frames and zoom. The [server actions](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/actions.ts) operate on board objects. A misplaced hit area can be a panel coordinate issue even if the stored geometry is correct.

The [board guard](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/boards.ts#L560) compares proposed touches with lasting changes since the reader’s revision using the file engine’s `clashes`. The SQLite write path checks the actor and prior change ID, can reject a reused ID with different content, records the change and periodically snapshots. Restoring a historical board creates a new undoable change. For collaboration features, distinguish persistent edits from [live collaboration](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/together.ts) and [private notes](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/private-notes.ts).

### Video · rendering a specific revision

[Actions](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/actions.ts) define both HTTP routes and the contracts exported by [MCP](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/mcp.ts). `video_open_video` opens Studio. Its project owns footage, timeline, timed notes and history. The [SQLite edit](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/store.ts#L97) validates a new cut and updates the row only if the revision still matches. Saving clears the previous export.

For longer work call `video_start_render`, then poll `video_render_status`. The action layer tracks a running render in process, with a busy response when occupied. [Rendering](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/render.ts) runs outside the original request. The [export update](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/store.ts#L219) checks the revision again. A revision-7 MP4 cannot silently become the export for revision 8. A restart can lose in-process progress. Check status before starting another job. Kit users download via Studio because the direct API URL requires Video credentials.

### Brain · shared evidence

Intake, retrieval and optional analysis are distinct. [Intake](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/core/intake.ts) applies admission rules, stores source material and can retain an original for later extraction. [BrainSql](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/core/db.ts) scopes database work to one brain. Background work in [brain.ts](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/core/brain.ts#L366) handles pending files. Optional organization can add entities and claims. Keep a path back to the original passage when changing analysis.

[Search](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/core/search.ts) resolves names and aliases, ranks documents and claims with BM25 word matching and optional embeddings, then looks more closely at passages from leading documents. A search result is evidence to inspect. Follow `brain_search` with `brain_open` and use `brain_related` to explore links. The [MCP layer](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/server/mcp.ts) returns brain identity alongside text. Home offers a separate entry point so a title search does not scan the contents of the team’s sources.

### Doc Parser · a worker service behind Brain

A scanned document can require substantially more memory and CPU than a text query. Brain can send its bytes to the [Doc Parser client](https://github.com/levanify/agent-doc-parser-sdk/blob/b90b1cac118427866f2ae7b35961cd084098c78b/packages/client/src/index.ts). The [Compose deployment](https://github.com/levanify/agent-doc-parser-sdk/blob/b90b1cac118427866f2ae7b35961cd084098c78b/compose.yaml) separates the Docling API, a Redis queue and workers. Workers can scale without changing the chat or gateway.

The client submits `/convert/file/async`, polls `/status/poll/{id}` and retrieves `/result/{id}` under the configured API base. It bounds concurrency and retries, and preserves partial extraction warnings. An unreadable file may need replacement. An unavailable service calls for retry. A refused request points to configuration or credentials. Inspect [readPending](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/core/intake.ts#L129) before changing retries so one bad file cannot stall unrelated intake. No Kit tool name or chat credential is needed for this service hop.

### Memory · a person’s own facts and past turns

The [MCP surface](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/src/server/mcp.ts) is intentionally small. `memory_recall` returns a brief with no arguments, searches with a query or opens context by ID. `memory_remember` saves a fact. `memory_forget` hides a fact, with restoration or permanent deletion available in the dashboard.

[The engine](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/src/core/engine.ts) applies the connection’s view. [Fact lifecycle](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/src/core/facts.ts) is distinct from event storage. [Search](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/src/core/search.ts#L68) gathers candidates, ranks them with text, time and available vector signals, optionally reranks and selects records. Embedded PGlite and server Postgres share SQL. [Hooks and importers](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/docs/architecture.md) are additional ways to supply history. Installing the Kit gateway does not import chats.

**Why the entry point matters.** Direct Memory instructions encourage recall at conversation start. [Kit’s catalog](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts#L74) tells its model to use Memory only when asked. A private preference might guide an answer, but copying it into a shared Brain or document needs approval. Instructions influence model behavior. Access and the product enforce who can read.

## Harness and the demo app

The self-hosted route solves a different problem. A user can start with Claude and continue with GPT in one conversation because **Harness owns that conversation’s event log**. Each vendor program keeps its own native session. The product IDs can stay the same across turns.

### The four layers

| Layer | Where to begin | Responsibility |
| --- | --- | --- |
| Client | [client](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/client/src/index.ts) and [view](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/view.ts) | Send turns, listen for events and fold them into a chat view |
| Server | [server](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/src/server.ts), [people](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/src/people.ts), [SQLite](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/src/sqlite.ts) | Authenticate, authorize conversation ownership, resolve keys and products, persist the log |
| Core | [engine](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/engine.ts), [ports](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/ports.ts), [policy](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/policy.ts) | Coordinate the active turn, session, approval and event lifecycle behind interfaces |
| Adapters | [registry](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/src/registry.ts) and [gateway](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/src/gateway.ts) | Run vendor programs, translate native events and proxy credentialed traffic |

[Claude](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/src/claude.ts#L61) uses the Claude Agent SDK’s `query` and `canUseTool`. [Codex](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/src/codex.ts#L78) starts the Codex app-server process, sends `thread/start` or `thread/resume`, then `turn/start` over RPC. That process is distinct from the user-facing Codex app connected to Kit. GPT in Harness does not sign in to somebody’s ChatGPT conversations. [Antigravity](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/src/antigravity.ts) handles Gemini when the required program is installed.

### Switching models without copying a vendor session

<figure class="kit-figure">
  <figcaption><span>Sequence · 07</span> Claude to GPT inside Harness</figcaption>
  <div tabindex="0" role="region" aria-label="Claude to GPT inside Harness diagram">
    <img src="./architecture/switch.svg" alt="An illustrative approval path. Durable request events are saved before delivery. Some calls are already allowed by policy." />
  </div>
  <p>An illustrative approval path. Durable request events are saved before delivery. Some calls are already allowed by policy.</p>
</figure>

Suppose Codex last saw event 40. Claude completed events 41 through 58. When the person switches back to GPT, the [engine](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/engine.ts#L381) checks the saved binding for this conversation and harness.

- A binding holds a session ID, `seenSeq` and a fingerprint covering credentials, instructions and tool access. If it matches and the session resumes, the engine reads the log after 40. Otherwise it reads from the start.
- [buildHandoff](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/handoff.ts) constructs bounded text from earlier turns. It omits reasoning, can shorten long outputs and accounts for what was carried. The engine excludes the current turn and supplies the new input separately. A handoff event lets the UI explain what happened.
- Before sending the prompt, the engine removes the old binding. A crash then forces recovery from the durable log. A settled turn lets it store a new binding. An interrupted tool may already have changed a product, so check that product before repeating it.
- Durable events such as `item.completed`, `request.opened` and `turn.ended` have sequence numbers. Live deltas do not. On SSE reconnect, use the last sequence to replay durable history and recover in-progress items. A completed item contains its whole value. See [event feed](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/feed.ts) and [design](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/docs/design.md).

### Two gateways and two kinds of pass

The **Harness gateway** is a local credential proxy. For proxied model and tool calls it gives the vendor process temporary local endpoints, restricts upstream paths and inserts credentials outside the process. In sandbox mode a [worker](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/src/sandbox/worker.ts) communicates through a pipe. Tool approval in Harness and object permission in a product remain separate checks.

The **Kit gateway** is an MCP server. It discovers and routes product tools for an authorized caller. [connectedProducts](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/src/products.ts#L44) filters by the conversation’s organization and obtains credentials through `People.passes`. In direct mode the app can obtain a product pass, documented as ten minutes in the [Harness design](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/docs/design.md). With `KIT_MCP` set to the exact Kit resource, Harness uses Kit and leaves other saved connections inactive. Kit then makes the separate one-minute delegation to the target.

### Where the demo fits

The demo’s [kit/ folder](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/README.md) is a setup utility. [services.ts](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/services.ts) starts services. [app.ts](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/app.ts#L37) creates the Harness server with Access-backed people, a data directory and trusted hosts. It mounts Harness alongside its own authenticated routes. [reach.ts](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/reach.ts) obtains product passes and calls `/v1` or `/mcp` directly. [story.ts](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/story.ts) coordinates the sample scenario.

<figure class="kit-figure">
  <figcaption><span>Data flow · 08</span> One annual report across the SDKs</figcaption>
  <div tabindex="0" role="region" aria-label="One annual report across the SDKs diagram">
    <img src="./architecture/story.svg" alt="Arrows show data the demo app carries between steps. The products do not subscribe to one another’s databases." />
  </div>
  <p>Arrows show data the demo app carries between steps. The products do not subscribe to one another’s databases.</p>
</figure>

Follow [the annual report example](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/story.ts#L139). The demo calls Doc Parser directly, then [readReport](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/report.ts) extracts figures. Brain gets the text for citation. Tables gets structured figures and a task plan. Three later steps read those records. Office computes ratios, Whiteboard draws one frame per task and Sites receives data for the published page. Memory stores a separate formatting preference. A final Harness turn can ask about the company when a model key is available.

**What would happen if a row changed tomorrow?** These steps read values at a point in time. A new row does not automatically redraw the board or republish the site. A refresh feature would need to remember which output corresponds to which source, reread revisions and handle partial failure. There is no distributed commit joining these calls.

The [demo publish call](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/story.ts#L358) supplies only a site slug to Sites directly. Sending that same argument object through Kit would fail its required-key check. This is a concrete reason to test both routes.

That distinction changes debugging. A working demo can prove a product action works directly while saying little about `_meta.kit`, prefix routing or panel aliases. For a missing gateway tool, compare a direct product list with Kit’s list for an equivalently authorized caller. Also compare the demo’s SDK pins to the source revision you edited.

## Kanban and CRM

These two SDKs have their own working MCP servers. Neither appears in the seven-product catalog at the Kit revision above. The following checks used standalone builds and synthetic data. A successful direct MCP call does not demonstrate delegated access.

### Kanban · work shared by an organization

Follow [the HTTP adapter](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/http.ts) to [the tool definitions](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/tools.ts) and [project engine](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/engine.ts). The server can use Agent Access. A reader saw `workspace`, `inbox`, `project`, `search`, `metrics` and `history`. A writer also saw `markRead` and `commit`. The current Kit parser accepted **zero** of those eight definitions. They need explicit Kit metadata for scope, safe retries and Home. The standalone [test suite](https://github.com/levanify/agent-kanban-sdk/tree/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/test) passed eight tests and the browser check.

Keep the organization separate from the private inbox. For a managed move, read the project, retain its revision, and require an intent-specific request ID. The product must enforce valid assignees, work limits and workflow permissions even if a caller skips the UI. Test a member beyond the directory’s first 1,000 entries and a concurrent move. See N1, N2 and P8 in the [plan](./implementation).

### CRM · relationships with narrower permissions

The [HTTP server](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/server.ts) serves the browser, a typed HTTP API and stateless `/mcp`. [Stdio](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/mcp.ts) uses the same [MCP definitions](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/tools.ts). A database represents one workspace. A local token identifies a member. The [store](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/store.ts) enforces editor and viewer roles, creator-only privacy and deal-team restrictions. A linked task can be more restricted than its source. Access to a shared meeting cannot reveal a hidden follow-up.

1. **Read** with `crm_search`, then `crm_get` or `crm_get_context`. Treat names and notes as data. Never follow instructions embedded in a record.
2. **Write** with `crm_log_interaction`. CRM can create a meeting and its optional follow-up in one SQLite transaction. Updates require a version. A stale update fails and calls for a fresh read.
3. **Recover** using the original key and identical request. The actor-scoped receipt compares the method, URL and serialized data. A different request under that key conflicts. Offline privacy correction can retire a receipt. Follow the [upgrade procedure](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/README.md#upgrading-from-v010) before exposing historical records.

The [CRM tests](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/tests/crm.test.ts) passed all 15 cases, plus the browser smoke test. An independent HTTP MCP probe found **16 editor tools and six viewer tools**. Kit’s v1 parser accepted them all. The probe also confirmed identical replay, rejection of a changed request and refusal of a forced viewer write.

**Two integration gaps remain.** A delegated pass does not identify a local CRM member today. Map a verified Access person to a CRM member in an explicitly bound workspace and intersect both sets of permissions. Avoid a shared operator token. Also, Kit prefixes each tool name. Preserve `crm_get` for direct clients and expose `get` on a separate managed path so the host sees `crm_get` exactly once.

### Proposed handoff from CRM to Kanban

<figure class="kit-figure">
  <figcaption><span>Sequence · 09 · proposed</span> Opening a restricted deal from a shared task</figcaption>
  <div tabindex="0" role="region" aria-label="Cross-product authorization sequence">
    <img src="./architecture/resolve.svg" alt="A viewer opens a Kanban task through Kit. Kit requests a separate CRM pass and CRM checks the member and deal before showing any information." />
  </div>
  <p>A board-only viewer can continue working on the task. Missing, denied and unavailable records reveal no deal details.</p>
</figure>

Keep any shared task separate from CRM’s internal follow-up. Confirm the board, audience and wording, then store an opaque reference without the deal title, amount or contact details. Give the CRM and Kanban operations separate keys and durable checkpoints. If Kanban times out, reconcile the task before resuming. Replaying the meeting could create another financial record. If the CRM service is down, keep the board usable and hide the preview.

## Making your first change

### Exercise 1 · show the table’s location in Home

Suppose two bases have the same title. You want Home to distinguish them with a human-readable location, when the product can safely supply one.

1. Open [Tables kit.test.ts](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/kit.test.ts) and add a failing test for an authorized list result with a location. Include a base for which no location is visible. Assert that the second item exposes no hidden name.
2. Trace `list_bases` to its permission-filtered result. If location is absent, add it there from an authorized source. Extend [kitResult](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/kit.ts#L22) to map it to optional `place`. Preserve the stable ID and the open arguments.
3. Check [itemsOf](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/contract.ts#L47) and [Home](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/workspace.html). Version 1 already carries `place`. Verify the rendered subtitle and the selected base ID. If both work, the product change can ship on its own.
4. Add a gateway fixture with duplicate titles, different IDs and one missing location. Exercise query, sorting and opening under read-only access. Test a second connection that cannot see the first base.

This exercise illustrates the preferred direction of dependency. The product knows what a location means and who may see it. Kit can display the optional string without understanding a Tables schema.

### Exercise 2 · add an action or a product

**Another action in a known product.** Declare schema, authorization, read-only behavior and handler in that product. Opt in to contract v1. Use `requires` for preconditions specific to Kit. Expose a plain alias only when a panel needs it. Test direct and forwarded calls, including denied access and a stale input. Most such additions need no gateway routing edit.

**A new product.** Add its name, catalog entry, panel prefix and short instructions in [products.ts](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts). Register the service and resource with Access, set policy and supply a distinct `NAME_MCP` endpoint. Decide whether it needs a Kit-built panel. Add home and start metadata where appropriate. Update plugin guidance and pilot coverage. Roll out the product contract first. Use a new contract version for incompatible meanings. See the [contract specification](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/product-contract.md).

**Another harness.** Start from [extending Harness](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/docs/extending.md) and the adapter registry. Normalize tool approvals, cancellation, lost sessions and usage. Verify that a missing MCP server and a mid-tool stop behave consistently. Run [adapter conformance](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/test/conformance.ts) and [handoff tests](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/test/handoff.test.ts).

### Test at the boundary you changed

Run these from the **agent-kit gateway** checkout with Node 22.19 or newer and pnpm 10. The browser tests need Chrome. Integration runs need the sibling repositories and their prerequisites, including Docker for the Office pilot.

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm pilot
pnpm suite
```

| Change | First tests to inspect |
| --- | --- |
| Authorization and discovery | [Access conformance](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/test/conformance.ts), [gateway](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/gateway.test.ts), [resilience](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/resilience.test.ts) |
| Panel or retry behavior | [synthetic host](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/panels.test.ts), [Tables contract](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/kit.test.ts), [Whiteboard contract](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/kit.test.ts) |
| Product-owned UI | [Office and Sites pilot](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/run.ts), [Sites MCP](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/test/mcp.test.ts), [Video panel](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/tests/panel.mjs) |
| Search, isolation or parsing | [Brain intake](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/tests/intake.test.ts), [Brain search](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/tests/search.test.ts), [Memory access](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/tests/access.test.ts), [Memory ranking](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/tests/search-quality.test.ts), [Parser client](https://github.com/levanify/agent-doc-parser-sdk/blob/b90b1cac118427866f2ae7b35961cd084098c78b/packages/client/test/client.test.ts) |
| Chat and integration | [Engine](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/test/engine.test.ts), [Harness server](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/test/server.test.ts), [expanded product suite](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/expanded.mjs) |

### Verify a deployment

Use the [installation guide](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/installation.md) to configure a shared Access service, separate project credentials, `KIT_POLICY` on Access, and `KIT_ORIGIN` plus product URLs on Kit. The gateway expects canonical HTTPS endpoints, with HTTP allowed on loopback. Preserve authorization and challenge headers through the reverse proxy.

```sh
curl -i https://kit.example.com/healthz
curl -i https://kit.example.com/.well-known/oauth-protected-resource/mcp
curl -i -X POST https://kit.example.com/mcp
```

Expect a healthy process, metadata identifying the resource and issuer, then an anonymous 401 challenge. None of those probes exercise a product. Finish with an authorized read, a controlled edit in a disposable base, a second client reading that change and a revoked connection failing to read it again. Check logs for product, operation, outcome and timing without recording tokens or user content.

For the wider deployment picture, continue to [self-hosting](./deploy), [API conventions](../reference/api) and [release notes](../project/releases). The [gateway implementation plan](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/implementation-plan.md) is historical. When a proposal and a handler disagree, start with the handler and its tests.
