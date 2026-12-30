# Managed architecture

A managed client connects to one Agent Kit MCP endpoint. Kit discovers the currently eligible products, translates a qualified tool name into a product call and asks Access for a separate delegated pass. Each product enforces its own permissions on the requested object.

<div style="overflow-x:auto;margin:24px 0">
<svg viewBox="0 0 760 430" role="img" aria-label="C4 container diagram of client apps, the Kit gateway, Access, product servers, storage and the monitoring timeline" style="width:100%;min-width:615px;background:#102639;border-radius:14px">
<defs><marker id="arrowKit" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#65d8bf"/></marker></defs>
<g fill="#1e435b" stroke="#436782">
<rect x="22" y="46" width="339" height="64" rx="10"/><rect x="398" y="46" width="339" height="64" rx="10"/>
<rect x="22" y="184" width="218" height="82" rx="10"/><rect x="270" y="184" width="218" height="82" rx="10" fill="#126359"/><rect x="518" y="184" width="219" height="82" rx="10"/>
<rect x="22" y="331" width="466" height="72" rx="10"/><rect x="518" y="331" width="219" height="72" rx="10"/></g>
<g fill="#9ad4e5" font-size="12" letter-spacing="1"><text x="23" y="27">C4 · CONTAINERS</text><text x="23" y="162">MANAGED SERVICES</text></g>
<g fill="none" stroke="#65d8bf" stroke-width="2" marker-end="url(#arrowKit)">
<path d="M190 110V130H344V184"/><path d="M568 110V130H418V184"/>
<path d="M270 225H240"/><path d="M488 225H518"/><path d="M379 266V331"/><path d="M488 367H518"/></g>
<g text-anchor="middle" fill="#edf8ff" font-weight="600" font-size="15">
<text x="192" y="73">Claude · ChatGPT · Codex</text><text x="568" y="73">Demo · Harness</text>
<text x="131" y="216">Agent Access</text><text x="379" y="216">Agent Kit</text><text x="628" y="216">Timeline</text>
<text x="255" y="359">Selected product servers</text><text x="628" y="359">Product storage</text></g>
<g text-anchor="middle" fill="#c1dbe9" font-size="13">
<text x="192" y="93">Each client authorizes separately</text><text x="568" y="93">Tour and chat use MCP</text>
<text x="131" y="239">Identity and delegation</text><text x="379" y="239">Tool and view routing</text><text x="628" y="239">Optional event metadata</text>
<text x="255" y="381">Validate actor, object and current revision</text><text x="628" y="381">History and receipts</text><text x="379" y="151">MCP</text><text x="408" y="303">Pass</text></g>
</svg>
</div>

## Trace a request in code

| Step | Where to start | Rule to preserve |
| --- | --- | --- |
| Install | [Access product inventory](https://github.com/levanify/agent-access-sdk/blob/main/packages/cli/src/products.ts) and [managed plan](https://github.com/levanify/agent-kit-demo-app/blob/main/kit/src/managed.ts) | Each selected product and gateway gets its own project and audience. |
| Authorize | [Demo bootstrap](https://github.com/levanify/agent-kit-demo-app/blob/main/server/access.ts) and [Harness connections](https://github.com/levanify/agent-harness-sdk/blob/main/packages/server/src/products.ts) | One connection per app and organization. A grant from another app cannot be reused. |
| Discover | [Product sessions](https://github.com/levanify/agent-kit/blob/main/src/products.ts) and [contract](https://github.com/levanify/agent-kit/blob/main/src/contract.ts) | Follow all pages within bounds, reject collisions and isolate unavailable products. Cached discovery is never authority for a call. |
| Act | [Gateway](https://github.com/levanify/agent-kit/blob/main/src/server.ts) and [tour client](https://github.com/levanify/agent-kit-demo-app/blob/main/server/reach.ts) | The tour and chat both use qualified MCP tools. The UI and bootstrap still need ordinary HTTP for sign-in, setup and rendering. |
| Link | [References](https://github.com/levanify/agent-kit/blob/main/src/references.ts) | Save an opaque locator. Reopen with the viewer's current grant and the target's current permissions. |
| Observe | [Timeline](https://github.com/levanify/agent-kit/blob/main/src/monitor.ts) and [Tables outcomes](https://github.com/levanify/agent-tables-sdk/blob/main/packages/server/src/outcomes.ts) | Distinguish a dispatched attempt from an operation that committed. Tables is the reference publisher. |

## How to add one product

1. Start with a standalone product. Give it a stable resource URL, a unique tool prefix and an independent datastore. Keep product business rules in one implementation shared by HTTP and MCP.
2. Register the product in Access, the gateway catalog and the launcher. Pick a private policy for personal data. Establish the verified actor and organization before granting any product rights.
3. Annotate the exposed tools with `_meta.kit`. Specify scope, action version, required fields, safe retry behavior and optional UI resource. Names at the product endpoint should be unqualified. The gateway adds exactly one namespace.
4. Exercise single-product, mixed, offline and revoked states. Compare complete role-specific catalogs with `pnpm contract candidate.json previous.json`. Treat compatibility differences as a release decision.
5. Have a second user follow an opaque reference after a role change. Test a lost response and a timed-out write before allowing automatic retries.

## What the beta implements

The numbers below match the [original backlog](./implementation). Treat the roadmap as a list of acceptance criteria. This table separates evidence in the repositories from work that requires a deployment.

| Packages | What to inspect | Remaining boundary |
| --- | --- | --- |
| B1–B3 · Baseline | [Regression suite](https://github.com/levanify/agent-kit/blob/v0.1.0-beta.5/tests/resilience.test.ts), [pinned clients and products](https://github.com/levanify/agent-kit/blob/v0.1.0-beta.5/pilot/revisions.txt) and [releases](/project/releases) | Rehearse restore against a disposable copy of each deployment’s state. |
| K1–K5 · Gateway | List pagination, per-connection discovery, live permission checks, unique callback ownership, versioned actions and request limits | A quota applies within one gateway process. Measure fleet-wide limits and product latency at the target load. |
| I1–I3 · Installation | The launcher shares Access product definitions. One Kit project represents the organization’s chosen targets. [Setup](https://github.com/levanify/agent-kit-demo-app/blob/v0.2.0/scripts/setup.ts) fetches the selection. | The gateway and launchers still have explicit product mappings. Update them together when onboarding a product. |
| A1–A3 · Monitoring | [Attempt and outcome tests](https://github.com/levanify/agent-kit/blob/v0.1.0-beta.5/tests/monitor.test.ts) cover privacy, tenant isolation and duplicate delivery. Tables has a durable publisher. | Establish committed outcome reporting for each additional product before using the timeline for a complete audit. |
| D1–D6 · Demo | Harness, the deterministic walkthrough and the launcher share Kit. [Walkthrough code](https://github.com/levanify/agent-kit-demo-app/blob/v0.2.0/server/story.ts) saves checkpoints and reads outputs back. | The integration tests use a scripted model. Check previously restricted chats and existing data before migration. |
| X1–X3, N1–N4 · Product links | Kanban can store opaque references to Tables, Brain and CRM. [The two-user test](https://github.com/levanify/agent-kit/blob/v0.1.0-beta.5/pilot/links.mjs) also exercises a viewer with only board access. | A failure between products can leave earlier work committed. The demo coordinates its own steps. A general distributed transaction is outside the design. |
| C1, U1 · Compatibility and views | The [fixture comparison](https://github.com/levanify/agent-kit/blob/v0.1.0-beta.5/scripts/contract.ts) and [panel tests](https://github.com/levanify/agent-kit/blob/v0.1.0-beta.5/tests/panels.test.ts) check schema and routing changes. | A passing check applies to its fixtures and pinned combinations. Require a role-specific comparison for each newly supported version. |
| P1–P9 · Product behavior | The [product pages](/sdks/) and tests below cover publication, edits, renders, evidence, Memory isolation, conversion, tasks and CRM. | Review retry behavior per operation. A key on one action gives no guarantees about a second action. |
| R1–R4 · Qualification | Synthetic browser clients, an OAuth handoff, the Harness proxy, failure tests and Home discovery provide repeatable checks. | Collect real model selection data, host builds, load distributions, restore evidence and rollout results before general availability. |
| X4, U2 · Conditional features | The current demo uses explicit links, on-demand reads and product editor navigation. | Continuous cross-product sync and a general embedded MCP Apps host inside the demo remain optional future work. |

## Follow one task across products

Suppose Mia links a confidential CRM deal to a shared task. Ben has access to the board alone. The task contains an opaque reference. The title and fields of the deal stay in CRM.

<div style="overflow-x:auto;margin:20px 0">
<svg viewBox="0 0 780 442" style="width:100%;min-width:640px;border-radius:14px;background:#102639" role="img" aria-label="Sequence diagram. Mia saves a sealed reference with a task. Ben opens the task, then Kit rechecks his authority to open the deal. A denial returns a generic unavailable result.">
<defs><marker id="refArrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#65d8bf"/></marker></defs>
<g fill="#eef8fe" font-size="15" font-weight="600" text-anchor="middle"><text x="68" y="35">Mia</text><text x="212" y="35">Ben</text><text x="383" y="35">Kit</text><text x="566" y="35">Kanban</text><text x="718" y="35">Access</text></g>
<g stroke="#648095" stroke-dasharray="4 5"><path d="M68 50V410 M212 50V410 M383 50V410 M566 50V410 M718 50V410"/></g>
<g fill="none" stroke="#65d8bf" stroke-width="2" marker-end="url(#refArrow)">
<path d="M68 88H383"/><path d="M383 128H68"/><path d="M68 173H383"/><path d="M383 173H566"/>
<path d="M212 236H383"/><path d="M383 236H566"/><path d="M566 275H212"/><path d="M212 315H383"/><path d="M383 315H718"/><path d="M718 356H383"/><path d="M383 399H212"/></g>
<g font-size="13.5" fill="#e4f3fe" text-anchor="middle">
<text x="226" y="77">kit_reference · crm_get + locator</text><text x="226" y="117">Opaque reference</text>
<text x="226" y="162">kanban_commit</text><text x="474" y="162">Save task + reference</text>
<text x="298" y="225">kanban_task</text><text x="474" y="225">Read task</text><text x="389" y="264">Task + reference</text>
<text x="298" y="304">kit_resolve</text><text x="551" y="304">Recheck Ben’s current CRM grant</text>
<text x="551" y="345">No grant</text><text x="298" y="388">Unavailable</text></g>
</svg>
</div>

If Ben later receives the CRM grant, the target still checks his membership, role and access to that deal. Removing his role should change the result the next time he opens the link. The reference binds the deployment, organization, target URL and action version. To rotate `KIT_REFERENCE_KEYS`, put the new key first and retain older keys for as long as existing links must open.

## Diagnose a failed operation

| Observation | Safe next action |
| --- | --- |
| The tool disappeared or Kit says it is not shared | List tools again for this connection. Check the organization, product grants, role, product health and action version. A viewer can lose a write tool before dispatch. |
| A tool returns a stale revision | Read the current object, compare the proposed change with the intervening edits and obtain fresh confirmation when required. |
| The transport closed after dispatch | Consult the product’s receipt or history. With `retry: key`, replay only the same input and key. With `retry: job`, poll the existing job. With `retry: reconcile`, establish the outcome before writing again. |
| A panel fails to open | Check the resource URI, media type, callback owner and host support. Fall back to text tools or the product editor. Keep the same authorization checks. |
| A timeline entry has no final outcome | Use the trace to inspect product history. For Tables, check the outbox backlog, publisher credential and delivery endpoint. An absent outcome cannot establish failure. |

## Run the checks

From a checkout of [Agent Kit](https://github.com/levanify/agent-kit/tree/v0.1.0-beta.5), follow the [workflow](https://github.com/levanify/agent-kit/blob/v0.1.0-beta.5/.github/workflows/check.yml) for the sibling paths, pinned commits, browser and build steps. Run `pnpm check` for the gateway, `pnpm pilot` for collaboration and publishing, `pnpm suite` for product and panel checks and `pnpm links --public` for Harness and Kanban. With a separately authorized CRM checkout, `pnpm links` adds the restricted-deal case.

For the [demo](https://github.com/levanify/agent-kit-demo-app/tree/v0.2.0), use the [quick start](/start/quick-start) first. Run `pnpm test` for setup and policy tests and `pnpm test:integration` with the default product set or with all nine products. Use a disposable environment. The integration runner uses its own database and ports starting at 5400. For [Mail](/sdks/mail), the 31 synthetic tests cover API and browser behavior without sending real messages.

## How much does discovery cost?

The [live public catalog](/reference/tools) for a demo owner with eight products, including explicit personal consent, contained **107 model-visible tools**. Their compact input schemas used **120,732 bytes** before descriptions, outputs and protocol overhead. Office, Video and Tables together account for 77,250 bytes, about 64% of the total. A single warmed discovery took about one second locally. That one observation is insufficient to predict latency for a hosted customer.

| Product | Tools | Input schema bytes |
| --- | ---: | ---: |
| Office | 14 | 29,044 |
| Video | 23 | 24,952 |
| Tables | 18 | 23,254 |
| Kanban | 11 | 13,088 |
| Sites | 12 | 9,815 |
| Whiteboard | 16 | 9,544 |
| Brain | 7 | 9,379 |
| Memory | 3 | 1,235 |
| Kit | 3 | 421 |

When adding products, compare the same tasks against both a single-product selection and the complete catalog. Record correct first-tool choice, invalid calls, turns, duplicate effects, refusals and completion. A smaller role-specific catalog is useful only if it preserves the operations people need. Never hide a missing authorization behind a generic search result.

## What scales and what still needs work

**Good fit for independent releases.** The gateway owns transport and naming. A change to the CRM data model can remain in CRM. The published schema, action guarantees and the target's authorization checks form the compatibility boundary. Pinned integration tests control which combination enters the demo.

**Reliability limits.** Discovery still fans out to enabled products. Bound request work, measure request and response sizes, and watch high-percentile discovery latency per product. A retry key works only for the exact operation that supports it. A multi-product workflow can partially succeed. Reopen the output of each prior step and reconcile uncertain writes before resuming.

**Privacy and visibility.** The optional timeline records action metadata. Product-specific history remains authoritative. Durable, reconciled outcome delivery across every product is still a rollout goal. Keep Memory private and keep [Mail](/sdks/mail) outside general work grants. Shared Home results must never infer access from a link alone.

**Client behavior.** MCP tool access and an embedded MCP Apps panel are separate capabilities. Validate the exact installed client build, list its tools, open a view, change the data in a second client, revoke access, close the panel and try the text fallback. Browser harness tests exercise the protocol. Desktop acceptance still requires real Claude, ChatGPT and Codex sessions.

See the [deployment guide](https://github.com/levanify/agent-kit/blob/main/docs/managed.md), [release matrix](/project/releases), [baseline architecture](/integrate/architecture) and [implementation backlog](/integrate/implementation).
