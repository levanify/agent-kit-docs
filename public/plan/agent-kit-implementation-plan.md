# Agent Kit implementation plan

Nine products, one MCP connection per client and explicit permissions for work across SDKs.

**Planning baseline** · 9 products · 12 SDKs · 15 repositories · 42 core packages and 2 conditional packages

## The delivery decision

Keep Agent Access responsible for identity and delegation, Kit responsible for MCP discovery and routing, and each product responsible for its objects, actions and history. **Build one trustworthy path first.** After closing the gateway defects, trace a Tables edit from an authorized demo session to a durable receipt. Then onboard Kanban as the eighth product and attach a restricted Tables record to a task. Repeat with a restricted CRM deal, so the second integration proves that one login preserves product-specific access. That sequence tests the most important platform decisions with three real products before asking every team to adopt them.

This is a proposed delivery plan for the existing beta. The [original gateway plan](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/implementation-plan.md) predates its implementation. Keep the existing Office and Sites handoff pilots as regression coverage. The [architecture walkthrough](https://levanify.github.io/agent-kit-docs/integrate/architecture) explains the current request path. The work packages here describe future changes. No application changes are implied by a checked-off design.

### What the evidence changes

| Reviewed behavior | Delivery decision |
|---|---|
| With seven products and equivalent write grants, Harness and a separate OAuth client saw 101 unique entries, including 10 app-only callbacks. Tool metadata and the Tables view matched. Six input schemas had structural differences after the proxy. | Keep Harness’s existing proxy and Kit mode. Compare behavior with fixtures rather than requiring byte equality. Retest at eight and nine products. |
| A withdrawn tool still dispatched after a fresh list. The gateway also retained old requirements, ignored a second page, treated a cached outage as complete and resolved an ambiguous alias by order. | Ship scoped, complete discovery and deterministic dispatch before rolling out independently versioned products. |
| Four methods produced one successful tool log. The same Video comment submitted twice produced two notes. Repeating a Tables edit with changed content and the same external ID produced a new revision. | Add operation-specific retry semantics, attributable attempts and authoritative product outcomes. Publish the Tables correction early. |
| Kanban main at `c2c22cb` passed its eight automated tests and browser check. A local MCP probe returned eight writer tools and six reader tools. The current Kit contract parser accepted zero. Kit and Kanban default to port 4600. | Add a real Kit contract and gateway registration. Allocate distinct managed ports. Validate 255 possible nonempty configurations after onboarding, compared with 127 for the current seven. The count describes configuration combinations, not installations already tested. |
| CRM at `c16c844` passed 15 tests and the browser smoke test. A separate HTTP MCP probe found 16 editor tools and six viewer tools. All passed the v1 metadata parser. The service expects CRM member tokens. Kit would prefix `crm_get` again. | Preserve standalone token and tool names. Add a delegated identity path and use unprefixed operation names on that path. Assign a distinct managed endpoint. Test 511 nonempty configurations once all nine products are registered. |

### Repository readiness

**Start in the existing 15 repositories.** No new service, repository or shared database is necessary. Put contract fixtures, reference schemas, routing rules and the compatibility runner in Agent Kit. Publish versioned artifacts from there so product CI can pin them independently. Keep consent and delegation in Access, tool execution in Harness, and the managed installation and walkthrough in the demo. Each product owns its adapter, authorization, records, recovery and data migrations. The docs repo publishes both the walkthrough and the plan. Split a package out only if consumers actually need an independent release or ownership boundary.

The existing source and local fixtures are sufficient to begin. Use a disposable workspace with synthetic CRM members for development. Before connecting an existing CRM database, its administrator must confirm the organization, member mappings and privacy review. Before general availability, obtain named host builds and accounts for R2 and agree on the operating budget for R3. These are release checks. They do not block the initial changes.

### Eight outcomes to hold the release to

| Objective | Primary work | Proof at release |
|---|---|---|
| 1 · Install any subset | I1, I2, N2, N4 | Every singleton starts independently. Omitted products require no installation. Mixed and complete installations upgrade and restore. |
| 2 · Authenticate once per client | I3, D1–D3, R2 | One grant per app and selected organization. Independent revocation, correct object access, explicit Memory and publication choices. |
| 3 · Add products | X1, N1–N4, C1 | Kanban and CRM join through registration and conformance. Existing products need no Kanban-specific routing branches. |
| 4 · Monitor agent actions | A1–A3, D1, P1–P9 | Every supported boundary has a coverage test. Attempts, denials, commits and jobs reconcile. Gaps are visible. |
| 5 · Keep maintenance local | I1, K4, C1, U1 | A product owns one set of rules. The common code is limited to demonstrated wire, test and host concerns. |
| 6 · Release independently | K1–K5, C1, R3 | Rolling upgrade with old readers and open panels produces no stale dispatch, unsafe retry or silent partial list. |
| 7 · Scale MCP Apps | U1, U2, P1–P9, R2 | A versioned product view works through supported clients. Tool-only use remains complete. |
| 8 · Link and act across SDKs | X1–X4, N1, P2, P5, P9 | A shared task can point to restricted evidence without sharing it. A partially completed multi-product action can resume safely. |

### Where to start

Open three small changes first. **B1** converts the diagnostic cases into regression evidence. **B2** captures the release set, storage and recovery baseline. **B3** corrects unsafe instructions immediately. Next, split work across gateway collection and snapshots, the action contract, installation inventory and Access consent. The first user-visible pilot is **D5**. The first cross-product pilot is **X3**.

Work packages describe outcomes. A large package will usually need separate test, producer, consumer and activation changes. Owners are suggested responsibilities. Sizes describe scope. **S** is one focused change, **M** spans an implementation and its consumers, and **L** needs a staged rollout or durable-state migration. Set calendar estimates after B1 and B2 reveal the actual test and deployment costs.

Use package dependencies to start work in parallel. Milestones govern promotion to users. For example, begin C1 when K3 and K4 are stable, even while the Tables pilot is running. Start X1 during installer work. U1 can begin after C1. For P1–P9, start domain tests and data work early, then integrate the view when its bridge is ready. A new safety rule always ships at the product boundary before a client relies on it.

**Two scope decisions.** X4 covers continuous synchronization when a workflow needs it. U2 covers a full MCP Apps host inside the demo. Both are conditional. The demo’s ordinary chat and guided actions through Kit, shared references, on-demand multi-product operations, and native-host MCP Apps qualification are in the core scope. Require the relevant conditional gate before enabling either additional feature.

## Delivery sequence

| Phase | Milestone | Work packages |
|---|---|---|
| 00 | Reproduce the failures and contain immediate risk | B1, B2, B3 |
| 01 | Make discovery and dispatch agree | K1, K2, K3, K4, K5 |
| 02 | Prove one authorized, traceable Tables edit | I1, I2, I3, A1, A2, A3 |
| 03 | Move the demo and Harness onto Kit MCP | D1, D2, D3, D4, D5 |
| 04 | Onboard Kanban and CRM and connect products safely | X1, N1, N2, N3, N4, X2, X3, X4 |
| 05 | Extend the contract across products and hosts | C1, U1, P1, P2, P3, P4, P5, P6, P7, P8, P9, U2, D6 |
| 06 | Qualify releases and operate them safely | R1, R2, R3, R4 |

## How SDKs link and act together

The first cross-product feature should let a user attach a Tables record to a Kanban task. A second user can follow the reference only if Tables grants access. Closing a task must still work during a Tables outage. Use the same contract to attach a Brain citation without adding a Brain-specific branch to Kanban.

### Separate four kinds of interaction

| User intent | Mechanism and owner | What is stored |
|---|---|---|
| Link to a task, object or passage | The source product issues a stable reference. The destination stores it. A resolver asks the target for the current viewer’s allowed representation when the person opens it. | Opaque locator, relation, optional version and a locally authorized label. Never credentials, cached private titles or embedded instructions. |
| Show a current value | A host batches read-only resolutions on demand. Show stale or unavailable status on failure. Recheck immediately on foreground, grant change or action. | A disposable, viewer-scoped projection with revision and expiry. Erase stale privileged displays on denial. |
| Copy a selected snapshot | The source enforces export rights. The destination enforces import and sharing rights. The person reviews selected data, recipients and visibility. | Destination-owned content and approved provenance. Revoking the link later cannot recall an authorized copy. |
| Perform work across products | The initiating app coordinates explicit typed steps. Agent steps enter via Kit MCP. A product-owned scheduled workflow needs a separate revocable authorization. | Durable step status, operation references, expected revisions, permitted object references and failure state. Each product owns its own commit. |

### Proposed portable reference

The example names the item while leaving the physical server and launch action under deployment control. It is a proposal for X1. Current Kanban task links accept HTTP URLs. Add a separate typed relation field with a migration that preserves those existing URLs.

```json
{
  "v": 1,
  "installation": "install_example",
  "organization": "org_example",
  "product": "tables",
  "kind": "record",
  "id": "opaque_reference_42",
  "mode": "pinned",
  "revision": "17"
}
```

- **Identity.** Keep the logical installation ID stable across host changes and restores. A product owns its ID codec and any typed anchors. Never infer identity from a task title, project name, email or host URL. Validate installation and organization against the current session. An opaque reference conveys zero authority.
- **Time.** A live link resolves the current authorized state. A pinned link must return exactly that revision or a clear unavailable outcome. If historical lookup is unsupported, offer an explicitly authorized snapshot or a live link. Never silently substitute the latest value.
- **Availability.** Resolve lazily with bounded fan-out and deduplicate requests within the same viewer and permission context. Keep missing or disabled products recoverable. Withhold unauthorized titles, owner names, IDs, deep links and existence signals. An inaccessible item and a missing item can share the same public response.
- **Portability.** Keep old or unknown reference versions inert and round-trip them. Importing into another organization requires explicit authorized rebinding of both ends. A clone of a deployment gets a new identity unless it is an authorized restore. Re-enable the same project to repair links. Never retarget by name.
- **Privacy.** If even an identifier discloses sensitive metadata, the product issues an opaque locator. Do not send raw stored locators to a viewer who cannot use them. The referenced product rechecks every open, export and write. Do not index private Memory or expand shared Brain citations without authorization.
- **Lifecycle.** Support rename, archive, deleted anchors, purge, restore and moved objects. A tombstone cannot be repurposed to point to a different object. Backlinks require a check on both sides. Delete a relation only from its owner unless another operation is separately approved.

### How a new SDK participates

A producer registers the kinds it can resolve and optional capabilities for opening, attaching, importing or exporting. A consumer declares accepted kinds, media types, versions, size limits and allowed effects. The host computes the intersection of those declarations, available services, the current grant and object rights. Validate both the descriptor and inputs before calling a typed product action. Keep runtime service addresses in trusted configuration. Never execute an embedded command, tool name or URL from a stored reference.

For embedded TypeScript SDKs, inject a small resolver and action client at application composition time. The domain layer can store a reference without importing another SDK. The host adapter obtains a scoped credential through Access and calls the relevant registered interface. For agent-originated work, the adapter uses the same Kit MCP path as external agents. Use the native product API for an explicitly authorized first-party integration only when it reaches the same action, permissions, receipts and audit. No product should depend on another product’s database, assume an upstream bearer token works downstream, or require every SDK to be installed.

### Example run with two durable writes

| Step | Action | If it fails |
|---|---|---|
| 1 · Inspect | Read the Tables record and capture revision 17, export policy and a live or pinned reference. Verify permission to create a task. Show exactly what will appear in the wider Kanban project. | If disallowed, stop before copying. Never use a model-generated task title containing restricted record data by default. |
| 2 · Create | Store the approved run and deterministic step identity. Send a Kanban commit with project, expectedRevision, requestId and the new typed attachment. Record task ID and result revision. | On timeout, query the authorized outcome or replay only within the documented request scope using the identical payload. If the connection identity changed, reconcile by history instead. |
| 3 · Link back | If approved, add the task reference to the record with a distinct operation identity and the expected source revision. | If the record has changed, keep the task, show a pending backlink and request review of the new state. Do not delete someone else’s edits as compensation. |
| 4 · Finish | Read both ends through the current grant. Record complete, partial, pending review or unknown. Make the run resumable by authorized operators. | Recover only incomplete steps. If either right is revoked, pause. A new grant must be verified before continuing. |

**Scale rule.** The first implementation needs a reference specification, an optional resolver and product-specific actions. Add a durable subscription mechanism only for repeated work. Do not generate a distinct tool for every ordered product pair. Test each producer and consumer against shared fixtures, then test high-risk combinations end to end. This keeps the new-product cost proportional to supported capabilities.

### Interoperability cases for the full ecosystem

| Combination | Contract to prove |
|---|---|
| Tables → Kanban → Tables | References work both ways. One task survives a lost reply. A denied backlink remains visible as unfinished work. |
| Brain → Kanban → Whiteboard | A citation and a board anchor resolve for authorized viewers. A third product can participate through the same resolver. Shared task access never unlocks private evidence or notes. |
| Tables → Office → Sites | Approve selected rows for a workbook at a stated revision. Review a separate public snapshot. A stale pointer blocks publication. A private reference is never a public URL. |
| CRM → Kanban | Keep a private meeting and its CRM follow-up in one CRM transaction. If a user requests a shared task, create it separately with an opaque deal reference and reviewed wording. A teammate with only board access sees no deal title, value, person, note, identifier or preview. |
| Video → Kanban | Pin review feedback to a cut and timestamp. Replacing a cut cannot silently move the annotation. A late render cannot overwrite the current export. |
| Memory → shared work | No implicit links or subscriptions. A deliberate, reviewed copy of selected text is a separate action with a new audience. |
| Doc Parser → Brain | A background job transfers authorized extraction results with source and job references. The worker never gains general product access. |

## 00 · Reproduce the failures and contain immediate risk

**Promotion gate.** Publish an internal test record with exact artifacts, known failures and the active release set. Fix unsafe retry guidance and keep unverified mutation paths out of automatic retries. The main branch stays green while the new failing cases run in a separate diagnostic job.

**If the gate fails.** Use the previous known-good artifacts for comparison. Keep restrictive retry and publication settings even when reverting a build.

### B1 · Make the review reproducible

Kit · M · Ready to start · Core · Objectives 1, 5, 6, 7

1. Port the six review probes into the gateway tests. Replace printouts with assertions on the desired behavior and product invocation count. Add duplicate Video comments and Tables replay as product-specific cases.
2. Capture the seven-product test as a repeatable pilot with an independent OAuth client, the real Harness resolver and its temporary proxy. Record role, effective scope, model-visible names, app visibility and UI resource content. Use synthetic data.
3. Establish a pinned Playwright browser job. Keep timeout and polling failures visible. Each fix moves its failing case from the diagnostic job into required CI.

**Acceptance.** Stock pilots pass. Record a failing trace for retired dispatch, tightened requirements, incomplete pagination, ambiguous aliases, cached outage and missing audit events. A successful diagnostic process alone never marks a fix complete.

**Recovery.** Isolate a flaky fixture with an owner and reproduction log. Keep deterministic assertions required after they pass.

**Start in**

- [`agent-kit/tests/resilience.test.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/resilience.test.ts)
- [`agent-kit/tests/panels.test.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/panels.test.ts)
- [`agent-kit/pilot/expanded.mjs`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/expanded.mjs)
- [`agent-kit/pilot/scenarios.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/scenarios.ts)
- [`agent-kit/.github/workflows/check.yml`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/.github/workflows/check.yml)

### B2 · Freeze a release and recovery baseline

Release engineering · S · Ready to start · Core · Objectives 1, 5, 6

1. Record exact SDK, gateway, installer, Access client archive, adapter, database migration and UI asset revisions for the running and proposed sets. Resolve the Office workspace versus pilot difference by testing both or pinning the one used for promotion.
2. Capture one upgradeable instance with disposable data, product IDs, approved grants and storage snapshots. Document backups, restore order and any single-writer stores. Save secret references only.

**Acceptance.** Rebuild the pinned set twice. Restore the test instance on isolated storage and reopen an object under the original identity. Produce a diff for the demo’s seven divergent overlapping pins.

**Recovery.** Keep the old release manifest and backups immutable. Block a promotion when a required artifact cannot be restored.

**Start in**

- [`agent-kit/pilot/revisions.txt`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/revisions.txt)
- [`agent-kit-demo-app/kit/src/sdks.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/sdks.ts)
- [`agent-kit-demo-app/scripts/check-releases.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/scripts/check-releases.ts)
- [`agent-kit/docs/installation.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/installation.md)

### B3 · Correct retry instructions at every entry point

Kit · S · Ready to start · Core · Objectives 5, 6

1. Remove blanket replay advice based on possession of an ID. Explain pre-dispatch refusal, known rejection and unknown outcome. For an uncertain write, show a read-back or history check unless a verified replay contract applies.
2. Correct the Tables walkthrough and timeout diagram. Document that changed content can be a new write despite a repeated external ID. Default managed Sites demos to preview until the publish checks pass.

**Acceptance.** Assert instruction, error and panel text for a lost response. Replay the identical Tables edit, then reuse the external ID with changed content. Expect revisions 1, 1, 2. Rebuild docs and verify the example.

**Recovery.** Keep conservative text and suppress automated mutation retries even on an older gateway.

**Start in**

- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-kit/src/apps/bridge.js`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/bridge.js)
- [`agent-kit/docs/installation.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/installation.md)
- [`agent-kit-docs/integrate/architecture.md`](https://github.com/levanify/agent-kit-docs/blob/313a4f90ebe33229c0d178b62705b4268155ce35/integrate/architecture.md)

## 01 · Make discovery and dispatch agree

**Promotion gate.** All six diagnostic cases have an assigned fix. The five routing and discovery cases pass as required tests. No retired or ambiguous dispatch follows a refresh. The audit diagnostic becomes mandatory in A1. Degraded catalogs are explicit.

**If the gate fails.** Drain suspect replicas and stop writes for affected products. Restore a tested compatible set or disable that target. An unsafe cache implementation is never an acceptable fallback for writes.

### K1 · Collect complete, bounded tool and resource lists

Kit · M · Depends on B1 · Core · Objectives 3, 5, 6, 7

1. Follow downstream cursors for tools and resources using the same authorized target. Bound pages, items, bytes and total time. Detect repeated cursors, invalid pages and cancellation. Define the supported POST, MCP version, JSON and SSE profile.
2. Publish only a completed product snapshot. Mark missing or stale contributions through partial status, a safe host-visible hint and internal reason codes. Keep healthy products available. Never reveal denied product names or treat an unsupported contract as a transient outage.

**Acceptance.** Two-page tools and resources are complete. Repeated cursors, excessive bytes and a page-two 503 never create a false-complete list. A warm 503 is marked degraded. A denied grant cannot reuse cached descriptions.

**Recovery.** Limit a problematic product to its previously tested, bounded release or disable its integration. Never silently discard later pages.

**Start in**

- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-kit/docs/product-contract.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/product-contract.md)

### K2 · Replace merged route facts with scoped snapshots

Kit · L · Depends on K1 · Core · Objectives 2, 3, 6

1. Replace the product-wide route map with immutable snapshots keyed by organization, client connection, target, effective permissions and contract generation. Derive list, lookup, Home and visibility from the same snapshot. Apply byte and entry limits, expiry and per-key refresh coalescing.
2. Swap on successful complete discovery, including an empty result. Fence out-of-order refreshes. Invalidate on refusal, withdrawal or incompatible version. Restrict stale data to authorized display. On a miss refresh once.
3. Until a trusted generation signal exists, refresh the selected product before a mutation that could rely on stale facts. Revalidate delegation and product preconditions on every call. Treat discovery failure as unavailable for that write.

**Acceptance.** Run two gateways, warm and cold, with two people and both roles. Remove a tool, tighten a required field, reorder refresh completion, revoke a grant and repeat after restart. Denied requests reach no mutation handler. A direct client cannot bypass product rules.

**Recovery.** Route affected traffic to verified replicas or temporarily make the target read-only. Evict old snapshots before resuming traffic.

**Start in**

- [`agent-kit/src/contract.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/contract.ts)
- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-kit/tests/resilience.test.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/resilience.test.ts)

### K3 · Give every callback exactly one owner

Kit · M · Depends on K2 · Core · Objectives 3, 6, 7

1. Build a validated name and URI index across the authorized catalog. Reserve kit_home and product prefixes. Reject duplicate model names, conflicting resource prefixes and ambiguous aliases. Keep unaffected qualified tools usable.
2. Prefer qualified callback names with explicit app visibility. Keep a legacy alias only when ownership is unambiguous across the configured set. If an owner could be missing during an outage, use a reviewed alias reservation or refuse the alias. Check visibility independently from authority.

**Acceptance.** Simulate two show callbacks, one unavailable owner, reserved-name collisions and an old open panel. No ambiguous call is forwarded. Unrelated tools still work. Composition fails CI on duplicate ownership.

**Recovery.** Keep unique legacy aliases for supported old views. Disable a conflicting panel and provide a read or open-by-ID fallback.

**Start in**

- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-kit/src/views.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/views.ts)
- [`agent-kit/pilot/video.mjs`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/video.mjs)

### K4 · Specify versioned action and result behavior

Kit + SDK maintainers · M · Depends on B1, B3 · Core · Objectives 3, 4, 5, 6, 7, 8

1. Extend version 1 only with optional, ignorable fields. Document product action version, effect, retry policy, error certainty, structured references, bounded pagination, next actions and view version. Ship schemas and golden examples for direct MCP, Kit, HTTP and app responses.
2. Parse explicitly at both ends. Preserve images, text, typed results and approved metadata while stripping private routing data. Reject contradictory scope and effect. Withhold unknown mandatory contracts, invalidate prior routes and surface a compatibility reason.
3. Make any new mandatory guarantee a negotiated capability or a new version. Preserve a compatible reader for existing releases. Avoid a shared runtime dependency for all SDKs.

**Acceptance.** Run old and new producer fixtures against both readers. Show no new authority on downgrade, no write retry inferred from generic isError, and correct qualification of every suggested next action.

**Recovery.** Stop emitting the optional additions. Keep compatible readers and conservative defaults. Disable a tool whose semantics cannot be represented safely.

**Start in**

- [`agent-kit/docs/product-contract.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/product-contract.md)
- [`agent-kit/src/contract.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/contract.ts)
- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-tables-sdk/packages/server/src/action.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/action.ts)
- [`agent-sites-sdk/packages/core/src/mcp/tool.ts`](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/mcp/tool.ts)

### K5 · Bound request work and isolate slow products

Kit + operations · M · Depends on K1, B3 · Core · Objectives 3, 5, 6

1. Pass one absolute deadline and abort signal through collection, delegation, fetch and stream parsing. Reserve time to reply before the host gives up. Align the existing 30-second panel wait and 50-second downstream budget. Move longer work to resumable jobs.
2. Add bounded in-flight and queue limits per tenant and product, explicit overload responses before dispatch, jittered read backoff and shutdown draining. Treat uncertain writes as unknown. Fail closed when Access is unavailable.

**Acceptance.** Inject a slow target, Access outage, client disconnect and shutdown after dispatch. Unaffected reads finish, queued work is bounded, late commits remain reconcilable and no mutation retries automatically.

**Recovery.** Lower concurrency and disable optional polling or heavy work. Keep timeouts bounded and never convert a denied grant into cached success.

**Start in**

- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-kit/src/apps/bridge.js`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/bridge.js)
- [`agent-kit/src/main.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/main.ts)

## 02 · Prove one authorized, traceable Tables edit

**Promotion gate.** Install Tables alone, sign in once for this app and organization, and complete a real edit through Kit. A dropped response and retry produce one commit, two attempts and one recoverable receipt. Demonstrate grant withdrawal, denied reads, privacy filtering and restoration.

**If the gate fails.** Disable new client entry points or new receipt issuance first. Keep existing receipt readers, delivery workers, authorization enforcement and migration records available until pending work is reconciled.

### I1 · Use one supported-product inventory

Installer + Kit · M · Depends on B2 · Core · Objectives 1, 3, 5, 6, 8

1. Maintain a versioned, reviewed inventory in Kit and publish a small machine-readable artifact. Generate or verify checked-in projections for the installer, Access CLI and gateway. Include stable IDs, package pins, dependencies, endpoint paths, scopes, privacy class, URI prefixes and compatibility ranges. Leave tool definitions in the products.
2. Extend the existing non-secret agent-kit.json selection with an optional managed gateway profile. Keep local and external deployment modes and support existing single-product setups. Separate optional Harness and Doc Parser services from product selection. Keep Office as one product.
3. Validate canonical origins, duplicate targets and reserved names. Add Video and reserve Kanban and CRM registration for N2 and N4. Skip installing and starting omitted products, including optional imports, packages and health checks. Preserve addresses for externally operated services.

**Acceptance.** Test all 127 nonempty selections through configuration and generation. Boot each singleton before general release. A Tables-only clean setup does not require Office, Bun, a renderer or the parser. An invalid or empty managed set fails clearly.

**Recovery.** Read prior configuration versions and pin the previous inventory. Preserve customer choices and data. An old config must never opt into additional products.

**Start in**

- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-access-sdk/packages/cli/src/products.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/cli/src/products.ts)
- [`agent-kit-demo-app/kit/src/kit.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/kit.ts)
- [`agent-kit-demo-app/kit/src/products.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/products.ts)
- [`agent-kit-demo-app/kit/src/sdks.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/sdks.ts)
- [`agent-kit-demo-app/server/settings.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/settings.ts)

### I2 · Provision Access, Kit and selected services safely

Installer + Access · L · Depends on I1, K2 · Core · Objectives 1, 2, 3, 5

1. First start or connect to Access. Reuse or register organization, app, Kit and selected targets. Persist returned IDs and protected secret references immediately. Preview a diff and require deliberate secret replacement.
2. Derive KIT_POLICY using real project IDs, including the separate personal list, grants and allowed scopes. Apply with the supported Access restart procedure. Configure exact product MCP endpoints, KIT_ORIGIN and Kit credentials. Start services with least privilege.
3. Distinguish liveness, configuration readiness and authorized downstream probes. Verify OAuth metadata and a 401 for anonymous MCP. Reconcile setup on retry, including interrupted registrations. Support a dry run for external operators.

**Acceptance.** Install twice, interrupt after a registration, recover a missing secret without silent rotation and verify project IDs and storage remain stable. Remove a grant before its URL. Re-enable the target without copying data.

**Recovery.** Stop newly provisioned services and restore reviewed configuration. Preserve IDs and credentials. Never restore a grant revoked after the snapshot.

**Start in**

- [`agent-kit-demo-app/kit/src/setup.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/setup.ts)
- [`agent-kit-demo-app/kit/src/store.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/store.ts)
- [`agent-kit-demo-app/server/services.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/services.ts)
- [`agent-kit-demo-app/server/access.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/access.ts)
- [`agent-access-sdk/packages/core/src/config.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/config.ts)
- [`agent-kit/docs/installation.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/installation.md)

### I3 · Authorize once per app and organization

Access · M · Depends on B1 · Core · Objectives 1, 2, 4

1. Render consent for the selected organization and recompute eligibility on organization changes. Recheck membership, selected targets, scopes and policy during submission, delegation and product verification. Keep OAuth and first-party app consent equivalent.
2. Offer all currently eligible work products in one step. Keep explicit fixed sets and opt-in future work coverage distinct. Require separate choices for Memory and publication within that flow. Explain the effect of replacing the organization on an existing binding.
3. Retain independent host grants and short-lived single-target passes. Clear stale capability caches on revocation. Keep object-level checks in each product.

**Acceptance.** Test two clients, two organizations, one person with different roles, a second person, fixed versus future grants, token refresh, downgrade and independent revocation on SQLite and PostgreSQL. A work wildcard alone never grants Memory or publication.

**Recovery.** Fall back to explicit current-product selections when discovery is uncertain. Require fresh consent for scope increases. Preserve denials.

**Start in**

- [`agent-access-sdk/packages/core/src/auth/index.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/auth/index.ts)
- [`agent-access-sdk/packages/core/src/auth/pages.tsx`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/auth/pages.tsx)
- [`agent-access-sdk/packages/core/src/portal/personal.tsx`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/portal/personal.tsx)
- [`agent-access-sdk/packages/core/src/directory/connections.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/directory/connections.ts)
- [`agent-access-sdk/packages/core/test/conformance.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/test/conformance.ts)

### A1 · Trace discovery, authorization and dispatch

Kit + Access · M · Depends on K2, K4, I3 · Core · Objectives 2, 4, 5, 6

1. Create a trusted trace at ingress. Record method, route, policy decision, stage and observed outcome for lists, resource reads, Home, each child call, errors and cancellations. Carry approved correlation fields across servers. Use only validated tool identifiers.
2. Instrument Access decisions, grant changes and target checks without raw tokens or personally supplied text. Distinguish durable audit from sampled performance telemetry. Provide a sink interface with explicit drop and backlog counters.
3. Make the missing audit diagnostic mandatory. Add privacy sentinel tests through error, exporter and support-bundle paths.

**Acceptance.** For the original four-method probe, observe all four completed requests and associated dispatches or refusals. Trace a rejected request before product contact. No raw arguments, names of unapproved targets, prompts, tokens or personal facts appear.

**Recovery.** Disable the external exporter and keep local evidence and lag alarms. If required durable admission fails, reject sensitive work before dispatch.

**Start in**

- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-access-sdk/packages/core/src/directory/connections.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/directory/connections.ts)
- [`agent-access-sdk/packages/core/src/directory/activity.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/directory/activity.ts)

### A2 · Make Tables the reference action implementation

Tables · L · Depends on K4, A1 · Core · Objectives 4, 5, 6, 8

1. Keep one typed action definition behind MCP and HTTP. Add stable structured read, edit, history and refusal fields. Preserve old response text and existing ownId behavior. Route delegated, direct API, UI and automation actions through the same authorization and audit rules.
2. Introduce an optional explicit operation key for the new replay contract. Atomically claim its scoped receipt, apply the change and persist the receipt and outbox event in the product transaction. Recheck permission before returning a receipt. Keep revision checks for new writes.
3. Provide a scoped outcome lookup by operation reference. Link workflow jobs as child operations. Declare each remaining mutation replayable, reconcilable or asynchronous after a test proves its semantics.

**Acceptance.** Simultaneous submissions, transport loss after commit, restart and redelivery yield one saved edit. Changed payload under the new key yields a conflict. Legacy 1, 1, 2 remains valid. No unauthorized receipt read. Compare HTTP, MCP and UI history.

**Recovery.** Stop advertising new keys to new clients. Keep handling outstanding keys and exporting committed events. Use forward-compatible schema additions and never regenerate receipt keys.

**Start in**

- [`agent-tables-sdk/packages/server/src/actions.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/actions.ts)
- [`agent-tables-sdk/packages/server/src/action.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/action.ts)
- [`agent-tables-sdk/packages/server/src/bases.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/bases.ts)
- [`agent-tables-sdk/packages/server/src/mcp.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/mcp.ts)
- [`agent-tables-sdk/packages/server/src/api.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/api.ts)
- [`agent-tables-sdk/packages/server/src/automation.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/automation.ts)

### A3 · Reconcile attempts with product outcomes

Operations + Tables · M · Depends on A2 · Core · Objectives 4, 6

1. Deliver product events from persistent storage with retry, backoff, leases and deduplication by event ID. Start with one consumer and the existing database. Use a separate durable path for reads and refusals when required.
2. Expose an organization-scoped operation timeline and pending-outcome view. Reconcile expired attempts, missing receipts, delayed events and long-running jobs. Alert on the oldest unsent record, ingestion gaps and unresolved writes.
3. Define retention, export permissions, deletion and incident recovery by data class. Separate internal identifiers from data shown to customers.

**Acceptance.** Turn off the collector during a write. Restart the product and deliver the event twice. One timeline shows two attempts, one commit and the final recovered outcome. Unauthorized operators cannot query another tenant. No event loss goes unreported.

**Recovery.** Pause publishing, retain durable records and resume from the acknowledged checkpoint. Throttle admission before storage exhaustion.

**Start in**

- [`agent-tables-sdk/packages/server/src/store.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/store.ts)
- [`agent-tables-sdk/packages/server/src/change-hooks.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/change-hooks.ts)
- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)

## 03 · Move the demo and Harness onto Kit MCP

**Promotion gate.** A fresh Tables-only demo chat and a deterministic walkthrough both use Kit. A separate client can reopen the result. Prove direct agent calls are blocked, reauthorize old conversations deliberately and rehearse rollback. Keep the broader pilot behind a profile until the product and host gates pass.

**If the gate fails.** Freeze new managed turns, drain outstanding work and reconcile unknown outcomes. Preserve transcripts and data. Revert the application release explicitly for eligible legacy sessions. Never automatically switch an in-flight turn or retry it through direct credentials.

### D1 · Bind Harness sessions and approvals to Kit capabilities

Harness · M · Depends on K3, K4, I3 · Core · Objectives 2, 4, 5, 6, 7

1. Reuse the exact Kit URL filter, one agent-kit connection, dynamic pass and temporary loopback proxy. Preserve rejection of custom servers in this mode. Leave standalone direct mode available separately.
2. Include organization, active connections, relevant authorized actions, effect version and tool policy in the session binding. Invalidate stale grants and remembered approvals on changes that widen effects. Do not fingerprint rotating tokens or prose.
3. Record proposal, approval, denial, dispatch and cancellation for owned turns. Verify app-only visibility per provider. Compare accepted input semantics across normalized schemas.

**Acceptance.** Run the real proxy pilot. The same grants yield the same names, visibility, resource content and authorized effects. Revoking the turn URL stops that turn only. Changed rights invalidate the old binding. All provider adapters pass conformance.

**Recovery.** Disable managed session reuse and force fresh approvals. Revoke temporary URLs. Do not restore expired access or carry permissions to another organization.

**Start in**

- [`agent-harness-sdk/packages/server/src/products.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/src/products.ts)
- [`agent-harness-sdk/packages/server/src/server.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/src/server.ts)
- [`agent-harness-sdk/packages/core/src/engine.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/engine.ts)
- [`agent-harness-sdk/packages/core/src/policy.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/policy.ts)
- [`agent-harness-sdk/packages/core/src/sessions.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/sessions.ts)
- [`agent-harness-sdk/packages/harnesses/src/gateway.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/src/gateway.ts)
- [`agent-harness-sdk/packages/harnesses/src/tool-schemas.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/harnesses/src/tool-schemas.ts)

### D2 · Connect both demo startup paths

Demo + installer · M · Depends on D1, I2 · Core · Objectives 1, 2, 5

1. Align SDK pins, submodules and package locks with the tested candidate. Register the demo as the first-party app and Kit as its connected resource. Remove per-product synthetic grants from the managed profile and use the Access consent flow.
2. Pass kit: registeredKitResource to the embedded createHarnessServer call. Set KIT_MCP in the standalone launcher. Resolve both from the same canonical registered URL. Preserve the demo’s own login, editor links and project identity.
3. Keep product credentials out of agent processes and browsers. Add a readiness check for a reachable and authorized Kit. Show actionable reconnect, missing grant and outage states.

**Acceptance.** Start both launchers on fresh and upgraded installs. See exactly one agent-kit server and one consent for eligible work products. A missing Kit or wrong organization yields zero product connections and no direct fallback.

**Recovery.** Keep the managed profile off for new sessions until settings and grants match. Preserve prior session records without reactivating obsolete credentials.

**Start in**

- [`agent-kit-demo-app/server/app.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/app.ts)
- [`agent-kit-demo-app/server/services.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/services.ts)
- [`agent-kit-demo-app/server/access.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/access.ts)
- [`agent-kit-demo-app/kit/src/products.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/products.ts)
- [`agent-kit-demo-app/kit/src/sdks.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/sdks.ts)
- [`agent-kit-demo-app/.gitmodules`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/.gitmodules)

### D3 · Migrate chat state without expanding access

Demo + Harness · M · Depends on D2 · Core · Objectives 1, 2, 5, 7

1. Replace per-product server toggles with one Kit connection, explicit organization and separate status for installed, consented and reachable products. Keep editors as human destinations. Disable irrelevant custom server controls.
2. Create new conversations with connections set to the single agent-kit name and approval set to ask. Map a trusted qualified action and structured artifact ID to a validated local editor destination. Never follow arbitrary URLs from model text.
3. Preserve old conversations as history. Offer a new linked conversation after explicit consent. Keep empty and restricted connections restricted. If per-chat product subsets are retained, enforce their intersection server-side for Home, lists, resources and calls.

**Acceptance.** Switch organizations, remove membership and resume an old restricted conversation. No silent expansion occurs. Reopen an artifact by ID. Missing metadata produces a manual open action. A false URL in model text cannot navigate.

**Recovery.** Disable session migration and retain history read-only. Require a fresh managed session with a confirmed organization.

**Start in**

- [`agent-kit-demo-app/web/Chat.tsx`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/web/Chat.tsx)
- [`agent-kit-demo-app/web/Workspace.tsx`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/web/Workspace.tsx)
- [`agent-kit-demo-app/web/api.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/web/api.ts)
- [`agent-kit-demo-app/server/app.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/app.ts)
- [`agent-harness-sdk/packages/core/src/engine.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/core/src/engine.ts)

### D4 · Replace direct story calls with a real MCP client

Demo · M · Depends on D2, A2 · Core · Objectives 2, 4, 5, 6

1. Use a supported MCP client and Streamable HTTP transport for the scripted tour. Share Kit URL validation, current organization checks and pass refresh with Harness. Use its own short-lived session and close it on cancellation.
2. Initialize, discover eligible tools, follow cursors, call qualified names and parse typed content. Retain tested transitional text adapters only for known product versions. Remove ad hoc SSE parsing. Tag calls as scripted, retain operation IDs and persist only safe checkpoints.
3. Migrate Tables first. Keep service setup, browser login, editor operations, health probes and internal document parsing outside the agent route.

**Acceptance.** With models disabled, create and read a base through Kit. Simulate split SSE, error envelopes, a lost reply and grant withdrawal. A failed discovery cannot trigger an HTTP product retry. Reopen the same base through a second client.

**Recovery.** Pause the story on error and offer status or recovery by ID. Never use a second client to replay an uncertain write.

**Start in**

- [`agent-kit-demo-app/server/reach.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/reach.ts)
- [`agent-kit-demo-app/server/story.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/story.ts)
- [`agent-kit-demo-app/server/report.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/report.ts)
- [`agent-kit-demo-app/package.json`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/package.json)

### D5 · Ship the Tables-only reference pilot internally

Demo + quality · M · Depends on D3, D4, A3, K5 · Core · Objectives 1, 2, 4, 5, 6, 7

1. Run a scripted provider through an actual Harness turn and a separate deterministic walkthrough in a disposable instance. Instrument agent egress separately from service and editor traffic. Deny product endpoint access to agent callers while allowing Kit to reach products.
2. Create, edit, conflict, retry, reopen, revoke and restore. Compare the app session, Kit attempts and product ledger. Save sanitized evidence and rehearse cutover for an old restricted chat.

**Acceptance.** Only one authorized Kit target is visible. Both paths complete, with zero direct agent product requests. History contains one effect after a lost reply. Disable Kit mid-turn and prove the client stops. Rollback preserves work and existing denials.

**Recovery.** Stop new pilot turns. Revoke pilot grants, reconcile pending operations and preserve all IDs and transcripts.

**Start in**

- [`agent-kit-demo-app/test/integration/demo.test.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/test/integration/demo.test.ts)
- [`agent-kit-demo-app/scripts/test-integration.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/scripts/test-integration.ts)
- [`agent-kit/pilot/expanded.mjs`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/expanded.mjs)
- [`agent-harness-sdk/packages/server/test/server.test.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/test/server.test.ts)

## 04 · Onboard Kanban and CRM and connect products safely

**Promotion gate.** Kanban works alone and beside Tables with one client grant. Link a task to a restricted Tables record, open it as two different people, remove the product and restore it. Complete a two-step action after a dropped response with one effect per step. Repeat with CRM, including an unmapped member and a teammate outside the deal team.

**If the gate fails.** Disable new link creation, subscriptions and workflow admission independently. Preserve existing opaque references, operation checkpoints and target data. A disabled integration should leave its parent product usable.

### X1 · Define a portable reference and capability contract

Kit + SDK maintainers · M · Depends on K4, I1 · Core · Objectives 3, 5, 6, 7, 8

1. Agree on one small versioned reference shape covering logical installation, organization binding, registered product, resource kind, opaque stable ID, optional anchor and revision mode. Keep plain web links distinct. Model product-defined composite IDs and typed anchors without interpreting them in the gateway.
2. Publish bounded descriptors for resource kinds, resolving, opening, attaching, exporting and consuming data. Bind advertised capabilities to known product actions with schemas, read/write classification and scopes. Generate fixtures for producers and consumers.
3. Use an optional injected resolver interface in embedded products. Keep standalone SDK entry points operable without Kit. Compile consumers against the wire schema, never other products’ implementation packages.

**Acceptance.** Round-trip a reference through persistence, export and an older reader. Reject fabricated origins, unsupported major versions, cross-organization use and malformed anchors. A new kind passes shared tests without changing existing consumers.

**Recovery.** Stop issuing unsupported kinds. Preserve unknown references inertly across edits and exports without executing or dereferencing them.

**Start in**

- [`agent-kit/docs/product-contract.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/product-contract.md)
- [`agent-kit/src/contract.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/contract.ts)
- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kanban-sdk/src/model.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/model.ts)
- [`agent-tables-sdk/packages/server/src/action.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/action.ts)

### N1 · Publish Kanban’s Kit contract and safe action results

Kanban · M · Depends on K4, X1 · Core · Objectives 2, 3, 5, 6, 8

1. Add version-1 Kit metadata to the existing shared operations. Keep workspace, inbox, project, search, metrics and history read-only. Mark commit and markRead as mutations. Preserve public names including markRead. Return typed results, stable task and project references, and structured errors alongside compatible text.
2. Require requestId and expectedRevision for managed commits, including zero for project creation. Check them inside the product for delegated requests. Preserve the existing actor, agent, organization and project scope and exact payload comparison. Keep markRead individually classified.
3. Add a bounded project-summary lookup for Home with no directory, inbox or task-body leak. Page the Access directory or resolve assignee IDs authoritatively. Avoid retrieving and exposing the entire membership on unrelated operations. Bound large project reads and searches.

**Acceptance.** Check direct and delegated identities, viewer exclusions, same request replay, different-payload conflict, stale expectedRevision, WIP limits, assignment beyond 1,000 members and private inbox. Test with the Access client bundled into the published server.

**Recovery.** Keep direct APIs compatible. Withhold the Kanban integration if an eligible version is missing. Preserve SQLite, existing task keys and history.

**Start in**

- [`agent-kanban-sdk/src/tools.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/tools.ts)
- [`agent-kanban-sdk/src/http.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/http.ts)
- [`agent-kanban-sdk/src/index.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/index.ts)
- [`agent-kanban-sdk/src/engine.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/engine.ts)
- [`agent-kanban-sdk/src/model.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/model.ts)
- [`agent-kanban-sdk/test/access.test.mjs`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/test/access.test.mjs)

### N2 · Register the eighth product end to end

Installer + Kanban · M · Depends on N1, I2, K3 · Core · Objectives 1, 2, 3, 5, 6, 7

1. Register kanban, KANBAN_MCP, read/write scopes, a reserved view namespace and launch action in the inventory. Use the verified release tarball and checksum or a pinned tested commit. Add the optional service to local and external setup, start order, backups and restore.
2. Resolve the 4600 collision in the managed profile. Keep Kit on 4600 and allocate Kanban a free port such as 4610. Set HOST, PORT, ORIGIN, KANBAN_DB, registered resource and Kit target consistently. Fail setup before starting a temporary owner session when Access settings are absent.
3. Verify single-product discovery and all eight together. Add a fresh Access role and future-grant case. Record new counts from the live composed catalog.

**Acceptance.** Generate all 255 nonempty configurations and boot the eight singletons plus the complete installation. Repeat with Kanban disabled, upgraded and restored. No effect on prior IDs, tool names or fixed grants. A work wildcard includes it only when policy allows.

**Recovery.** Withdraw the Kanban grant first, then remove its target and stop the service. Keep the database, registration and port assignment for later reactivation.

**Start in**

- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/pilot/revisions.txt`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/revisions.txt)
- [`agent-kit/docs/installation.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/installation.md)
- [`agent-kit-demo-app/kit/src/products.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/products.ts)
- [`agent-kit-demo-app/server/settings.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/settings.ts)
- [`agent-access-sdk/packages/cli/src/products.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/cli/src/products.ts)
- [`agent-kanban-sdk/src/server.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/server.ts)
- [`agent-kanban-sdk/README.md`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/README.md)

### N3 · Bind a CRM workspace to a verified organization

CRM + Access · L · Depends on I3, K4, X1 · Core · Objectives 2, 3, 5, 6, 8

1. Keep the existing local HTTP and stdio paths. Add a distinct managed MCP path. Validate the Access issuer, audience, organization, person, delegation and scopes on each request. Bind one database to one organization and installation. Reject unmapped identities, missing configuration, wrong audiences and revoked members. Avoid temporary demo users in managed mode.
2. Provide administrator-controlled mappings from stable Access person IDs to active CRM member IDs. Never match by email or display name. Intersect delegated capabilities with the local role, object visibility and inherited restrictions. Recheck inside each operation, including history and replay. Keep personal agent attribution separate from the data owner.
3. Back up and restore a synthetic copy. Review existing linked tasks using the 0.1.1 offline privacy procedure. Require an explicit decision before restriction, record withdrawn receipts and repeat validation after any restore.

**Acceptance.** Two organizations with the same display names cannot share a file or identity. A viewer cannot force an edit. A removed member loses access through an open session. Team-only deals and private follow-ups stay absent from search, history, links, counts and returned receipts. Direct clients continue to work.

**Recovery.** Disable the managed endpoint and withdraw its target. Preserve membership, records, history and withdrawn receipts. Recheck privacy restrictions before reopening a restored copy.

**Start in**

- [`agent-crm-sdk/src/server.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/server.ts)
- [`agent-crm-sdk/src/store.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/store.ts)
- [`agent-crm-sdk/src/tools.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/tools.ts)
- [`agent-crm-sdk/src/member.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/member.ts)
- [`agent-crm-sdk/src/privacy.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/privacy.ts)
- [`agent-crm-sdk/tests/crm.test.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/tests/crm.test.ts)
- [`agent-access-sdk/packages/client/src/contracts.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/client/src/contracts.ts)

### N4 · Install and discover CRM without duplicate prefixes

Kit + installer + CRM · M · Depends on N3, I2, K3 · Core · Objectives 1, 2, 3, 5, 6, 7

1. Register crm and CRM_MCP with read and write scopes. Use a free managed port such as 4620 for CRM beside Kit on 4600 and Kanban on 4610. Validate origins, resource IDs, storage ownership and assigned ports before starting. Preserve the standalone defaults.
2. Standalone calls keep crm_get. Offer get on the delegated endpoint so Kit prefixes it exactly once. Derive both catalogs from one definition. Preserve required key and version fields, return typed identity and revision data and retain text for older clients. Avoid automatic recent private records.
3. Pin the supported build, lockfile, SQLite migration and mapping version. Include provisioning, health checks, backup, disable and upgrade in the installer. Generate the 511 nonempty selections, then boot each singleton, a mixed installation and all nine. Test CRM on an existing grant separately from a new consent.

**Acceptance.** The baseline has six read and ten additional editor actions. Compare exact authorized names with product discovery, reject crm_crm_* and forced writes and keep existing product names stable. A CRM outage affects only its own operations. Uninstall and reinstall without changing IDs or linking a different workspace.

**Recovery.** Remove CRM from the Kit grant and service inventory, drain work and retain the isolated database and mappings. Other products remain available. Never replace a missing delegated pass with a local CRM token.

**Start in**

- [`agent-crm-sdk/src/tools.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/tools.ts)
- [`agent-crm-sdk/src/server.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/server.ts)
- [`agent-crm-sdk/docs/integrations.md`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/docs/integrations.md)
- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/pilot/revisions.txt`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/revisions.txt)
- [`agent-access-sdk/packages/cli/src/products.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/cli/src/products.ts)
- [`agent-kit-demo-app/kit/src/products.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/products.ts)
- [`agent-kit-demo-app/kit/src/sdks.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/kit/src/sdks.ts)

### X2 · Resolve links using the current viewer’s rights

Kit + Tables + Kanban · L · Depends on N2, A2, I3 · Core · Objectives 2, 4, 6, 7, 8

1. Expose a typed, read-only resolver backed by authorized product capabilities. For MCP, route via Kit with a fresh target pass. An embedded caller supplies an equivalent authenticated resolver. The target resolves its own ID and checks current access.
2. Add a separate reference field or attachment operation to Kanban tasks and a Tables record reference result. Validate source read, allowed disclosure and destination edit independently. Save a reference and a safe user label only. Protect sensitive identifiers with opaque handles if necessary.
3. Batch visible resolutions by target, scope and viewer. Never recursively unfurl content or trigger writes on render. Suppress target titles, existence hints and deep links for unauthorized viewers. Use the same behavior in human pages and panels.

**Acceptance.** Link a record to a task. The authorized viewer opens the exact record. A colleague with only Kanban access sees no source data. Rename the record, deny access, archive it, remove and reinstall the service. The task remains editable in every case.

**Recovery.** Disable resolution and show inert attachments. Restore the prior renderer without removing the reference field or widening access.

**Start in**

- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-tables-sdk/packages/server/src/actions.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/actions.ts)
- [`agent-kanban-sdk/src/model.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/model.ts)
- [`agent-kanban-sdk/src/tools.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/tools.ts)
- [`agent-kanban-sdk/web/app.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/web/app.ts)

### X3 · Coordinate multi-product actions with resumable steps

Demo + workflow owners · L · Depends on X2, A3, D4 · Core · Objectives 2, 4, 5, 6, 8

1. Implement the first recipe in the owning application. Select a Tables record, create a Kanban task with its reference, then attach the task reference back to the record on explicit approval. Prefer one atomic task commit for create plus link.
2. Persist a small run record with per-step operation IDs, input fingerprints, authorized references, expected revisions and status. Reauthorize every step and recover by receipt. A downstream failure leaves earlier commits visible. Resume only missing steps.
3. For automated SDK interactions define a separate narrow, revocable automation grant for the declared trigger, targets and actions. Until that exists, require an active authorized caller. Route agent steps through Kit. Keep durable scheduling out of the gateway.

**Acceptance.** Lose the task-create reply and restart. Exactly one task exists. If the backlink is denied or conflicts, the timeline shows the completed task and a pending or refused backlink. A different client can verify status without inheriting a secret or replaying the create.

**Recovery.** Stop new runs. Let safe active steps settle and present unresolved work with links. Undo only through an authorized, reviewed product operation against unchanged state.

**Start in**

- [`agent-kit-demo-app/server/story.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/story.ts)
- [`agent-kit-demo-app/server/reach.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/reach.ts)
- [`agent-tables-sdk/packages/server/src/automation.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/automation.ts)
- [`agent-kanban-sdk/src/index.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/index.ts)

### X4 · Support optional change subscriptions without coupling SDKs

Product automation + Access · L · Depends on X3, A3 · Conditional · Objectives 3, 4, 6, 8

1. Start with an explicit refresh action. When recurring synchronization is needed, add opt-in typed change events from committed product logs with minimal reference, revision, origin and causation. Keep audit payloads private.
2. Bind subscriptions to an owner, organization, permitted kinds and target actions. Reauthorize on delivery. Use durable cursors, deduplication, per-object ordering, hop limits, self-origin suppression, dead-letter review and repair by authorized reread.
3. Implement only single-direction refresh for the first pair. Define ownership for every field. A backlink index is a rebuildable, access-filtered projection. Add it only when an actual reverse-lookup flow needs it.

**Acceptance.** Replay duplicates, reverse delivery order, introduce a gap, disable the subscriber and restore it. State converges without loops or duplicate tasks. Revocation halts delivery before exposing later changes. Verify no central broker is required for the first use case.

**Recovery.** Pause subscriptions, preserve checkpoints and switch to explicit refresh. Treat this package as conditional until a customer workflow needs continuous sync.

**Start in**

- [`agent-tables-sdk/packages/server/src/syncs.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/syncs.ts)
- [`agent-tables-sdk/packages/server/src/automation.ts`](https://github.com/levanify/agent-tables-sdk/blob/cbcb056ab83842fec71c8f11f8a149122aa6c6f6/packages/server/src/automation.ts)
- [`agent-kanban-sdk/src/index.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/index.ts)
- [`agent-access-sdk/packages/core/src/directory/connections.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/directory/connections.ts)

## 05 · Extend the contract across products and hosts

**Promotion gate.** Every enabled SDK passes its transport, privacy and audit cases. The complete walkthrough and another independent product combination work through Kit. Views and callbacks work on supported hosts with a usable tools-only path. Independent releases pass the compatibility matrix.

**If the gate fails.** Withdraw a failing capability or affected view and keep the stable tool and text fallback. Roll back a product behind compatible readers. Preserve mandatory policies and data written under the newer release.

### C1 · Gate independent releases with a shared test kit

Release engineering · M · Depends on B2, K4, K3 · Core · Objectives 3, 5, 6, 7, 8

1. Publish versioned fixtures and a black-box runner from Kit. Require each SDK to exercise its released executable or packed artifact with its own vendored Access client. Test direct APIs, SDK calls, MCP, Kit, schema transformations and reference behavior.
2. Run current and previous supported consumers against current and candidate producers in both rollout orders. Include mixed replicas, old panels and open sessions. Pin integration sets by immutable hashes. Create a reviewed compatibility report per release.
3. Run producer tests per change, selected pairs and gateway composition in CI, and all services together before promotion. Compare actual tool names, schemas, effects and resource URIs. Unknown mandatory versions fail the affected capability safely.

**Acceptance.** An incompatible fixture blocks only the responsible release. An additive release works with the previous reader. Test packaged Access clients from the 0.1.0, 0.2.0 and 0.2.2 families where supported, plus the candidate.

**Recovery.** Pin the previous producer or compatible gateway and keep old readers. Require a new verified report before reenabling a withdrawn capability.

**Start in**

- [`agent-kit/.github/workflows/check.yml`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/.github/workflows/check.yml)
- [`agent-kit/pilot/revisions.txt`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/revisions.txt)
- [`agent-kit/pilot/scenarios.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/scenarios.ts)
- [`agent-kit/pilot/expanded.mjs`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/expanded.mjs)
- [`agent-kit-demo-app/scripts/check-releases.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/scripts/check-releases.ts)

### U1 · Standardize the MCP Apps bridge and bundle lifecycle

MCP Apps · L · Depends on K3, K4, C1 · Core · Objectives 3, 5, 6, 7, 8

1. Extract proven shared behavior for initialization, host capabilities, input, result, callbacks, cancellation, context, sizing, focus, accessibility, teardown, retries and polling. Keep client-specific display hints in adapters. Preserve vetted nested metadata and CSP.
2. Define immutable view URIs, payload versions, allowed callbacks and a mapping for qualified or direct names. Keep the previous supported bundle and handlers addressable on every replica. Add old-URI handling to the gateway before moving a view.
3. Pilot the move with Tables. Publish the view with the product and keep Kit serving the previous URI during overlap. Keep Home in Kit. Preserve text and trusted manual-open fallbacks and avoid file-name-driven actions.

**Acceptance.** Open an old panel during rollout, perform a safe read, deny unrelated callbacks and revoke access while typing. Hide, resume and close the frame. Verify polling stops, drafts survive appropriately, stale privileged content clears and no late message commits work.

**Recovery.** Pin the old tested bundle on every replica or disable the launch hint. Reopen by authorized object ID. Never weaken sandbox policy to restore rendering.

**Start in**

- [`agent-kit/src/apps/bridge.js`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/bridge.js)
- [`agent-kit/src/apps/index.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/index.ts)
- [`agent-kit/src/views.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/views.ts)
- [`agent-kit/src/workspace.html`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/workspace.html)
- [`agent-kit/tests/panels.test.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/panels.test.ts)

### P1 · Guard publication and version Sites previews

Sites · M · Depends on K4, A1, U1 · Core · Objectives 2, 4, 6, 7, 8

1. Enforce reviewed version, expected draft and expected live at the delegated product boundary. Treat first publication with null live explicitly. Preserve the conditional database update. Require trusted confirmation of this exact content and destination for managed publication.
2. Version preview callbacks, typed next actions and audit decisions. Keep published data separate from references. Preview an approved export and redact restricted links from public HTML and metadata.

**Acceptance.** Reject missing or changed pointers, unapproved publication, stale confirmation and missing publish scope. A lost reply is reconciled by live version. Roll back content without corrupting operational site data.

**Recovery.** Withdraw publish from the Kit profile, project grant and eligible connections. Continue draft and preview operations.

**Start in**

- [`agent-sites-sdk/packages/core/src/mcp/tools/sites.ts`](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/mcp/tools/sites.ts)
- [`agent-sites-sdk/packages/core/src/sites/versions.ts`](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/sites/versions.ts)
- [`agent-sites-sdk/packages/core/src/mcp/tool.ts`](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/mcp/tool.ts)
- [`agent-sites-sdk/packages/core/src/mcp/preview/view.ts`](https://github.com/levanify/agent-sites-sdk/blob/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0/packages/core/src/mcp/preview/view.ts)

### P2 · Keep Office edits and handoffs reliable

Office · L · Depends on K4, A1, U1 · Core · Objectives 4, 5, 6, 7, 8

1. Keep one product and preserve per-format edit engines, request evidence and seen-state validation. Add action outcomes, receipts where supported, audit records and versioned callbacks. Split lengthy guidance into discoverable detail after agent evaluation.
2. Accept typed evidence references or explicit snapshots from Tables. Retain the selected revision and provenance. Keep Office file-local links separate from cross-product references.

**Acceptance.** Exercise sheet, document and deck by hand and through MCP, conflicts, changing source data, lost replies, revision checks, old views and a revoked share. Preserve existing preview and draft behavior.

**Recovery.** Pin compatible reader and view versions. Disable new imports first and leave previously saved content editable.

**Start in**

- [`agent-office-sdk/packages/server/src/actions/perform.ts`](https://github.com/levanify/agent-office-sdk/blob/18cca26dc1237233e4807e4ace9daf87183b90a8/packages/server/src/actions/perform.ts)
- [`agent-office-sdk/packages/server/src/actions/edit.ts`](https://github.com/levanify/agent-office-sdk/blob/18cca26dc1237233e4807e4ace9daf87183b90a8/packages/server/src/actions/edit.ts)
- [`agent-office-sdk/packages/server/src/mcp/kit.ts`](https://github.com/levanify/agent-office-sdk/blob/18cca26dc1237233e4807e4ace9daf87183b90a8/packages/server/src/mcp/kit.ts)
- [`agent-office-sdk/packages/server/src/mcp/file-view.ts`](https://github.com/levanify/agent-office-sdk/blob/18cca26dc1237233e4807e4ace9daf87183b90a8/packages/server/src/mcp/file-view.ts)
- [`agent-office-sdk/packages/server/src/store/change.ts`](https://github.com/levanify/agent-office-sdk/blob/18cca26dc1237233e4807e4ace9daf87183b90a8/packages/server/src/store/change.ts)

### P3 · Preserve board collaboration and private notes

Whiteboard · M · Depends on K4, A1, U1 · Core · Objectives 4, 5, 6, 7, 8

1. Move the board view into the product after the Tables pilot. Keep the image and snapshot at the same revision. Preserve per-object conflict rules, undo and request comparison. Add typed references for selected objects and versioned outcomes.
2. Audit accepted edits and denied calls at the product boundary. Keep private note text and unauthorized previews out of reference labels, telemetry and shared exports.

**Acceptance.** Independent moves survive. Overlapping moves conflict. A reused key with a changed payload fails. Test stale image, lost stream, old URI, private notes and downgrade while editing.

**Recovery.** Serve the previous view or open by board ID. Keep conflict checks and authoritative board history.

**Start in**

- [`agent-whiteboard-sdk/packages/server/src/action.ts`](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/action.ts)
- [`agent-whiteboard-sdk/packages/server/src/boards.ts`](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/boards.ts)
- [`agent-whiteboard-sdk/packages/server/src/private-notes.ts`](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/private-notes.ts)
- [`agent-whiteboard-sdk/packages/server/src/mcp.ts`](https://github.com/levanify/agent-whiteboard-sdk/blob/b62fd521b02d0cca215466a478da50b7c27c98ec/packages/server/src/mcp.ts)
- [`agent-kit/src/apps/whiteboard.js`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/whiteboard.js)

### P4 · Protect Video writes and long-running renders

Video · L · Depends on K4, A1, U1 · Core · Objectives 4, 5, 6, 7, 8

1. Keep comments and creation in reconcile-only mode until atomic scoped keys exist. Store a keyed receipt with each new comment or project. Do not collapse intentionally identical comments with different operation keys.
2. Replace process-only render ownership with a durable job record, revision, owner lease, status and result reference. Fence late workers, verify the revision before attaching output and emit job events. Version the studio URI and expose a reference to a particular cut.

**Acceptance.** Two retries under one key produce one comment. Two intentional submissions produce two. Restart a renderer, cancel a job and finish an obsolete cut. Exactly one valid export attaches and others cannot overwrite it. Run a real render.

**Recovery.** Disable new renders, drain or fence workers and retain job status. Disable replay claims for older unkeyed endpoints.

**Start in**

- [`agent-video-sdk/src/actions.ts`](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/actions.ts)
- [`agent-video-sdk/src/store.ts`](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/store.ts)
- [`agent-video-sdk/src/render.ts`](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/render.ts)
- [`agent-video-sdk/src/mcp.ts`](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/src/mcp.ts)
- [`agent-video-sdk/public/panel.html`](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/public/panel.html)
- [`agent-video-sdk/tests/video.test.ts`](https://github.com/levanify/agent-video-sdk/blob/9a69467c856c4cd51f261be1516a9516ec4f0b05/tests/video.test.ts)

### P5 · Make Brain evidence a typed source

Brain · M · Depends on K4, A1, U1, X1 · Core · Objectives 4, 5, 6, 7, 8

1. Add source, passage, citation, warning, pagination and revision fields. Retain wrapped untrusted content and existing role checks. Make the product view consume IDs directly and remove the prose parser after compatibility overlap.
2. Preserve source key deduplication. Audit ingest, search, denial and worker actions. Support an explicit link from a Kanban task to a Brain source as the second consumer test. Keep shared Home free of Brain content.

**Acceptance.** Change prose and ID formatting without breaking the view. Reopen a cited passage, replace and delete the source, deny it to another viewer and confirm stale citations never silently jump. Verify parser retries and retrieval evaluation.

**Recovery.** Keep compatible text and citations. Disable new reference creation if evidence cannot be resolved. Never infer an ID from altered prose in a new contract.

**Start in**

- [`agent-brain-sdk/src/core/brain.ts`](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/core/brain.ts)
- [`agent-brain-sdk/src/core/audit.ts`](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/core/audit.ts)
- [`agent-brain-sdk/src/core/search.ts`](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/core/search.ts)
- [`agent-brain-sdk/src/server/mcp.ts`](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/server/mcp.ts)
- [`agent-brain-sdk/src/server/worker.ts`](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/server/worker.ts)
- [`agent-kit/src/apps/brain.js`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/brain.js)

### P6 · Keep personal Memory out of shared flows

Memory · M · Depends on K4, I3, A1, U1 · Core · Objectives 2, 4, 5, 6, 7, 8

1. Retain the personal delegation check, per-user writer and small recall, remember and forget surface. Add typed IDs and refusals to a product-owned view. Use a privacy-specific receipt and audit policy.
2. Exclude Memory from general references, Home results, backlink indexes and automation. Permit deliberate user-reviewed copying of specific text into another product only with fresh approval. Retain no personal facts, queries or identifiers in shared logs.

**Acceptance.** Test organization switching, wildcard exclusion, mute, restore, conflicting replacements, forget and revocation in an open panel. Inspect exported telemetry and shared objects for sentinel facts and private identifiers.

**Recovery.** Remove the personal grant or disable its view. Retain secure deletion, privacy controls and the user’s existing store.

**Start in**

- [`agent-memory-sdk/src/server/callers.ts`](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/src/server/callers.ts)
- [`agent-memory-sdk/src/server/mcp.ts`](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/src/server/mcp.ts)
- [`agent-memory-sdk/src/core/engine.ts`](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/src/core/engine.ts)
- [`agent-memory-sdk/src/core/schema.ts`](https://github.com/levanify/agent-memory-sdk/blob/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1/src/core/schema.ts)
- [`agent-kit/src/apps/memory.js`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/apps/memory.js)

### P7 · Bound Doc Parser work at the calling product

Doc Parser + consumers · M · Depends on K5, A1 · Core · Objectives 3, 4, 5, 6, 8

1. Keep the parser an internal dependency. Authorize input at the source, enforce size and concurrency limits per tenant in the caller and persist a safe job reference. Carry deadlines and cancel or abandon polling explicitly.
2. Keep the client dependency-free. Preserve unreadable, unavailable and refused distinctions, pin worker images and maintain network isolation. Attribute job events to the caller without recording files or text. Do not introduce a second Docling server wrapper.

**Acceptance.** Run client fixtures and an isolated real-service conversion. Simulate unreadable input, overload, partial output, timeout, worker loss and retries. No document is discarded because of a service or settings failure.

**Recovery.** Pause new submissions and keep retryable inputs at the origin. Restore the prior image and drain outstanding jobs safely.

**Start in**

- [`agent-doc-parser-sdk/packages/client/src/index.ts`](https://github.com/levanify/agent-doc-parser-sdk/blob/b90b1cac118427866f2ae7b35961cd084098c78b/packages/client/src/index.ts)
- [`agent-doc-parser-sdk/compose.yaml`](https://github.com/levanify/agent-doc-parser-sdk/blob/b90b1cac118427866f2ae7b35961cd084098c78b/compose.yaml)
- [`agent-doc-parser-sdk/docs/self-hosting.md`](https://github.com/levanify/agent-doc-parser-sdk/blob/b90b1cac118427866f2ae7b35961cd084098c78b/docs/self-hosting.md)
- [`agent-brain-sdk/src/server/worker.ts`](https://github.com/levanify/agent-brain-sdk/blob/9fb45522e711ab44019258d0074008aa89735f8b/src/server/worker.ts)
- [`agent-kit-demo-app/server/story.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/story.ts)

### P8 · Complete Kanban views, events and packaged distribution

Kanban · M · Depends on N2, U1, A3 · Core · Objectives 4, 5, 6, 7, 8

1. Reuse transactional project history and add correlated read, denial, inbox and notification coverage. Keep assignee and activity details private to appropriate readers. Build a product-owned, versioned project or task view with scoped callbacks and tools-only recovery.
2. Install the packed artifact into a clean consumer. Compare embedded SDK, HTTP, MCP and Kit for WIP, blockers, revision and retry semantics. Document one writer per store and backup requirements.

**Acceptance.** Change a task in one host and reopen it in another. Test conflicting moves and task links, private inbox, former members, archived projects and reactivation. The packaged command works without a source checkout.

**Recovery.** Roll back the view independently. Keep the board and history accessible by typed tools while callbacks are disabled.

**Start in**

- [`agent-kanban-sdk/src/index.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/index.ts)
- [`agent-kanban-sdk/src/tools.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/tools.ts)
- [`agent-kanban-sdk/src/http.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/http.ts)
- [`agent-kanban-sdk/web/app.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/web/app.ts)
- [`agent-kanban-sdk/test/browser.mjs`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/test/browser.mjs)
- [`agent-kanban-sdk/build.mjs`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/build.mjs)

### P9 · Protect CRM references, follow-ups and audit evidence

CRM + Kanban · L · Depends on N4, X2, X3, U1, A3 · Core · Objectives 2, 4, 5, 6, 7, 8

1. Keep interactions and optional follow-ups atomic inside CRM. Key writes by actor and intent, require versions for updates, reject changed payloads and preserve withdrawn receipts. Correlate attempts and outcomes without contact details, financial values, note text or raw record payloads.
2. Add a versioned read-only deal view with an authorized resolver and tools-only fallback. Permit only opaque references to approved kinds. Start with a restricted deal and a Kanban task. No implicit sync, copied customer fields, hidden backlinks or automatic publication. Treat record content as untrusted.
3. Make a separate shared-task action require explicit destination, audience and text review. Checkpoint the CRM and Kanban steps separately. Resolve again for the current viewer on every open. Withdraw a rendered view on denial, logout or account change.

**Acceptance.** Simulate a lost reply after the CRM commit and again after the optional Kanban write. One meeting, one CRM follow-up and at most one authorized board task remain. A board-only viewer learns nothing about the deal. Revoke access while a panel is open, test offline privacy correction, and verify restricted data never appears in telemetry.

**Recovery.** Turn off the view, link issuance and optional workflow separately. Keep existing opaque links inert. Reconcile in-progress receipts before resuming. Preserve all visibility restrictions.

**Start in**

- [`agent-crm-sdk/src/store.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/store.ts)
- [`agent-crm-sdk/src/tools.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/tools.ts)
- [`agent-crm-sdk/src/schema.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/schema.ts)
- [`agent-crm-sdk/src/views.tsx`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/views.tsx)
- [`agent-crm-sdk/src/privacy.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/src/privacy.ts)
- [`agent-crm-sdk/tests/crm.test.ts`](https://github.com/levanify/agent-crm-sdk/blob/c16c844a4779e709672a65dc053fddec3c74131e/tests/crm.test.ts)
- [`agent-kanban-sdk/src/model.ts`](https://github.com/levanify/agent-kanban-sdk/blob/c2c22cbe61cdda981f94f8ed46a89f00da158d9b/src/model.ts)
- [`agent-kit/src/contract.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/contract.ts)

### U2 · Host MCP Apps in the demo when interactive views are enabled

Demo + MCP Apps · L · Depends on D5, U1, X2 · Conditional · Objectives 2, 5, 7, 8

1. Add an isolated host surface alongside native editor navigation. Read authorized resources through Kit, validate MIME type, URI ownership and CSP, and negotiate supported capabilities. Keep tokens server-side.
2. Bind frame, source window, origin policy, person, organization, conversation and resource. Validate messages and request IDs, enforce a per-view allowlist, and apply approval policy to writes. Support context, resize, lifecycle, teardown and a manual fallback. Do not treat model text as a callback.
3. Begin with Tables then Kanban and check delegated object permissions on every callback. A rendered editor iframe alone does not qualify as an MCP Apps integration.

**Acceptance.** Run an allowed edit, unrelated callback, stale grant, second-frame message, missing view, hidden tab and cancellation. No credential crosses the frame. A tools-only session still completes the workflow.

**Recovery.** Disable interactive hosting and retain the qualified MCP path and authorized editor navigation. This work can follow tool parity if the demo only needs tools at launch.

**Start in**

- [`agent-kit-demo-app/web/Workspace.tsx`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/web/Workspace.tsx)
- [`agent-kit-demo-app/web/Chat.tsx`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/web/Chat.tsx)
- [`agent-kit-demo-app/server/app.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/app.ts)
- [`agent-kit/pilot/editor.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/editor.ts)
- [`agent-kit/pilot/frame.js`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/frame.js)

### D6 · Complete the nine-product managed walkthrough

Demo + SDK maintainers · L · Depends on D5, X3, P1, P2, P3, P4, P5, P6, P7, P8, P9 · Core · Objectives 1, 2, 3, 4, 5, 6, 7, 8

1. Migrate remaining calls using the walkthrough map below. Check discovery before each branch and show why optional stages were skipped. Verify evidence and effects from authoritative reads. Add explicit links between the task and the approved Tables and Brain references.
2. Update assertions from matching two server names to one agent-kit server with successful brain_search and Tables actions. Preserve product-owned schemas and IDs. Default to preview for Sites. Confirm Memory consent and avoid private content in shared results.
3. Remove managed-mode direct agent clients and credentials after pilot evidence. Keep the independent standalone deployment option documented.

**Acceptance.** Run Tables alone, Kanban alone, CRM alone, a mixed set without personal consent and all nine. Record real effect checks, disabled-product behavior and zero direct product requests from demo agent paths. Human editors, service setup and parser traffic remain separately classified.

**Recovery.** Pause the affected optional stage and resume by receipt after repair. Revert to the tested subset with no implicit permission change.

**Start in**

- [`agent-kit-demo-app/server/story.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/story.ts)
- [`agent-kit-demo-app/web/Story.tsx`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/web/Story.tsx)
- [`agent-kit-demo-app/server/report.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/server/report.ts)
- [`agent-kit-demo-app/test/integration/demo.test.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/test/integration/demo.test.ts)
- [`agent-kit-demo-app/scripts/list-tools.ts`](https://github.com/levanify/agent-kit-demo-app/blob/e1f564957256eec66030fa17142a45bfb3c9e1ea/scripts/list-tools.ts)

## 06 · Qualify releases and operate them safely

**Promotion gate.** Promote only the products and host capabilities that have passed the declared profile. Attach the release manifest, compatibility report, audit reconciliation, host matrix, load results and recovery evidence. Communicate explicit limitations for any deferred features.

**If the gate fails.** Stop expansion on a safety failure. Withdraw unsafe grants, drain in-flight work, restore the last compatible artifacts and reconcile business effects. Use the recovery rules below before restarting admission.

### R1 · Measure agent selection and Home quality

Kit + evaluation · M · Depends on D6, C1 · Core · Objectives 1, 3, 5, 6, 8

1. Align Home’s accepted and forwarded query limit. Keep recency for recent work and preserve per-product relevance for searches. Return bounded, fair results and explicit continuation or narrowing instructions. Avoid unrelated calls when no authorized Home capability exists.
2. Measure discovery count, schema bytes, task selection, invalid calls, turns and successful completion per host and role. Test tool descriptions for fully qualified recovery names. Keep app-only tools out of model selection. Try concise descriptions and capability discovery before adding more verbs.

**Acceptance.** Use identical find, edit, conflict, link, resume and refusal cases in one-product and full installations. Review every task regression against baseline. No unsafe publication, private result or duplicate effect is tolerated.

**Recovery.** Restore last proven descriptions and ranking. Leave richer detail discoverable. Do not replace all actions with an untyped universal dispatcher.

**Start in**

- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/src/views.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/views.ts)
- [`agent-kit/src/server.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/server.ts)
- [`agent-kit/pilot/expanded.mjs`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/pilot/expanded.mjs)

### R2 · Qualify each real client and its fallback

Host integrations · M · Depends on D6, U1 · Core · Objectives 2, 5, 6, 7, 8

1. Run the host matrix below on specified account policies, operating systems and app versions. Record exact version, authentication, grant set, tools, view behavior and date for each result. Keep redacted evidence of both success and denial.
2. Test Claude to Codex to Claude and the reverse on one object. Repeat with ChatGPT where available and the demo. Record tool, read-only view and interactive support independently. Requalify after host or bridge upgrades.

**Acceptance.** One app grant covers eligible products. Token refresh, role changes, independent revocation, handoff, callback policy, stale panels and a tools-only workflow are demonstrated. Unsupported host features are labeled and cannot block the supported fallback.

**Recovery.** Disable the failing display hint, callback or profile on that host. Retain qualified, tested tools and communicate the exact limitation.

**Start in**

- [`agent-kit/docs/office-pilot.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/office-pilot.md)
- [`agent-kit/scripts/plugins.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/scripts/plugins.ts)
- [`agent-kit/tests/panels.test.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/panels.test.ts)
- [`agent-kit-docs/integrate/agents.md`](https://github.com/levanify/agent-kit-docs/blob/313a4f90ebe33229c0d178b62705b4268155ce35/integrate/agents.md)

### R3 · Exercise tenant load, outages and recovery

Operations + SDK maintainers · L · Depends on A3, K5, D6 · Core · Objectives 1, 3, 4, 6, 8

1. Measure direct and gateway paths using the same identities and data. Separate product, Access, gateway, model and render timings. Profile discovery, polling, storage contention and job pressure. Set numeric capacity and recovery targets from the intended deployment profile before rollout.
2. Execute the failure drills below. Verify tenant limits, drain times, visibility of unknown results, database restore and audit recovery. Use single owners for live stores until coordination is proven.
3. If Access dominates, batch eligibility or connection decisions, retaining target-bound passes and revocation checks. If a store saturates, partition ownership or migrate behind that SDK’s tested persistence interface.

**Acceptance.** Record sustained capacity, p50/p95/p99, queue age, saturation, degraded results, data loss window and recovery time. No cross-tenant disclosure, silent lost effects or unbounded backlog. Repeat on restored data.

**Recovery.** Keep the previous concurrency envelope and store topology. Shed optional work before essential reads. Require operator recovery if a writer may have split ownership.

**Start in**

- [`agent-kit/tests/resilience.test.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/tests/resilience.test.ts)
- [`agent-kit/src/products.ts`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/src/products.ts)
- [`agent-kit/compose.yaml`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/compose.yaml)
- [`agent-access-sdk/packages/core/src/directory/connections.ts`](https://github.com/levanify/agent-access-sdk/blob/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6/packages/core/src/directory/connections.ts)
- [`agent-harness-sdk/packages/server/src/sqlite.ts`](https://github.com/levanify/agent-harness-sdk/blob/13df9454549342887d0fdfb633f4e6451f8809aa/packages/server/src/sqlite.ts)

### R4 · Promote by cohort and close migration

Release engineering + docs · M · Depends on R1, R2, R3 · Core · Objectives 1, 2, 3, 4, 5, 6, 7, 8

1. Publish the tested product set, release notes, configuration examples, consent choices, cross-product behavior, known limitations, recovery instructions and contributor checklist through the docs release process. Keep proposal-only features labeled.
2. Promote from a disposable tenant to an internal cohort, an opted-in organization and progressively larger cohorts. Compare each gate with baseline through a refresh and a worker recovery cycle. Make a separate decision for each claimed host feature.
3. Retire legacy aliases and direct demo grants only after usage evidence, agreed support windows and migration consent. Leave standalone products intact. Track each old deployment that still needs a compatible reader.

**Acceptance.** All eight objectives have release evidence. A clean install, upgrade, product disable/re-enable, same-object reopen, consent replacement and rollback all work from the published instructions. Exercise the optional gates whenever those features ship.

**Recovery.** Stop rollout, disable the affected feature, restore known-good artifacts and issue a scoped status update. Preserve all past audit evidence and reconcile before resuming.

**Start in**

- [`agent-kit-docs/integrate/architecture.md`](https://github.com/levanify/agent-kit-docs/blob/313a4f90ebe33229c0d178b62705b4268155ce35/integrate/architecture.md)
- [`agent-kit-docs/integrate/deploy.md`](https://github.com/levanify/agent-kit-docs/blob/313a4f90ebe33229c0d178b62705b4268155ce35/integrate/deploy.md)
- [`agent-kit-docs/integrate/chat.md`](https://github.com/levanify/agent-kit-docs/blob/313a4f90ebe33229c0d178b62705b4268155ce35/integrate/chat.md)
- [`agent-kit-docs/integrate/troubleshooting.md`](https://github.com/levanify/agent-kit-docs/blob/313a4f90ebe33229c0d178b62705b4268155ce35/integrate/troubleshooting.md)
- [`agent-kit-docs/project/releases.md`](https://github.com/levanify/agent-kit-docs/blob/313a4f90ebe33229c0d178b62705b4268155ce35/project/releases.md)
- [`agent-kit/docs/installation.md`](https://github.com/levanify/agent-kit/blob/318b83d3264d95c47d9acea76e5db3918d9b5835/docs/installation.md)

## Authentication, actions and monitoring

### One app grant, many selected products

1. Register a distinct project for Kit, each enabled product and the demo. Authenticate the client once to the Kit resource for one organization. External clients complete MCP OAuth. The demo signs its person in through Access, requests one grant to Kit and obtains a pass server-side. Each app retains its own revocable credentials.
2. Bind the effective set to the configured installation, organization policy, consented selection, grant scopes and current product rights. Default to all currently eligible work products in one consent screen. Treat future-product coverage, personal Memory and publishing as distinct choices. Invitations, re-consent, revoked grants or a new organization can require user interaction.
3. Keep Work and Personal separate. Authorizing one product never confers another’s object rights. Require a fresh target-specific pass for delegated work. If the organization changes, close old bindings and refresh tool lists and views. Keep one active organization per client binding until a separate simultaneous-binding design is verified.
4. For publication, check registration of publish scope on both Kit and Sites, policy grant, explicit consent, `KIT_SITES_PUBLISH=1`, product permission and a trusted approval bound to the exact reviewed version and pointers. Keep publication disabled if the host cannot supply adequate confirmation. A model’s statement that consent exists is insufficient.

### Wire changes and retry policy

Add optional capabilities under the existing versioned contract. Older consumers can ignore additional descriptive fields. A required semantic change needs a new name or a negotiated contract version. Do not assume the gateway forwards product-only metadata to hosts. Return concise actionable text and validated structured results with permitted references, revision, outcome and safe next action. Keep actionable guidance consistent across the SDK, HTTP, MCP and panel.

| Class | Rule at the caller | Product obligation |
|---|---|---|
| Read | Retry transient errors with jitter inside the original budget. Stop on denial. | No business mutation. Mark reads explicitly and reauthorize each attempt. |
| Replayable write | Preserve the same original request, operation identity and security context. Retry only inside the stated retention window. | Store a scoped receipt and normalized request fingerprint atomically with the effect. Refuse changed inputs. Recheck permission on receipt replay. |
| Reconcile-only write | After unknown outcome, re-read by stable ID or history and allow a new decision. Never assume a timeout means failure. | Explain how to verify the postcondition. Apply revision and concurrency rules on the next distinct change. |
| Asynchronous job | Submit once with an operation key, poll the returned job and cancel explicitly if supported. | Persist job identity, status and output revision. Ignore superseded results and prevent two workers from claiming one effect. |

A transport request ID correlates a response. A revision protects against stale edits. An operation ID identifies one intended action. An attempt ID identifies each dispatch. Only a product’s committed receipt establishes the effect. Preserve native behavior for legacy actions. Tables derives its internal ID from action and canonical input including the supplied ID, excluding the revision for edit batches. Kanban’s current commit compares the saved payload within organization, project, actor and agent scope. Neither rule can be assumed for a different product.

### Evidence for every observable action

| Producer | Must record | What it can prove |
|---|---|---|
| Harness or an owned UI | Turn, tool proposed, approved, denied, canceled and dispatched, approved panel interaction, step identity | What the owned host saw, including actions stopped locally. External hosts may never report these events. |
| Kit | Authentication result, list and page outcomes, resources, Home and child calls, named calls, retries, refusal stage, latency and unknowns | What reached Kit and what response was observed. A timeout cannot prove rollback. |
| Access | Authorization, target, scope, consent and membership changes, grant and delegation decisions | Which identity and authority were checked. Do not include credentials. |
| Product | Direct SDK, API, MCP and UI reads, denials, validation and transaction outcomes, object class and safe revision | The authoritative business result. Outbox entries share the transaction or existing durable change log. |
| Worker or workflow | Job accepted, started, failed, canceled, superseded, finished and reconciled | Effects after a chat ends, including parsing, indexing, synchronization, notifications and rendering. |

Use a small internal event record. Generate trusted IDs server-side. Accept externally supplied correlation as a hint only. Put each step under a parent operation and add a unique event ID for deduplication. Mark uncertain actor attribution as unknown.

```json
{
  "v": 1, "event": "action.committed", "eventId": "evt_3",
  "time": "2030-01-01T10:15:30Z",
  "traceId": "trace_1", "parentOperationId": "run_1",
  "operationId": "create_task_1", "attemptId": "attempt_1",
  "organization": "org_example", "client": "demo",
  "initiator": "unknown", "product": "kanban",
  "action": "commit", "outcome": "committed", "revision": 12
}
```

Add internal actor, connection and object references only where policy permits it. Keep secrets, tool arguments, prompts, results, titles, private facts and access tokens out of logs. Separate restricted audit queries from aggregate metrics. Decide retention, maximum retry horizon, replay-key expiration behavior and data deletion before claiming a guarantee. Scope metrics labels to bounded dimensions such as product, action class, stage and outcome.

For mandatory coverage, persist admission locally before a sensitive action. Capture completion or mark the attempt unresolved for reconciliation. Use durable records for reads and denials that do not open a business transaction. If required admission cannot be written, refuse before dispatch. Ordinary telemetry can degrade with a visible gap counter. Remote collector outages must not block already durable work. Make idempotency receipts live at least as long as the advertised retry period.

**Acceptance query.** For every operation in a test run, enumerate attempts, actor certainty, policy decision, product outcomes and child jobs. Every attempt must have one terminal observation or an explicitly unresolved status with a reconciliation owner. For a replayable write, the query must find at most one committed effect. Count refused and canceled requests separately from failed operations. Never infer hidden model activity inside Claude, ChatGPT or Codex.

## Demo and client verification

### Two demo paths, one product interface

| Caller | Route and proof |
|---|---|
| Embedded demo | Existing demo session → `createHarnessServer({ …, kit: registeredKitResource })` → conversation bound to the selected organization and `connections: ["agent-kit"]` → temporary Harness proxy → Kit MCP. Confirm an actual provider tool call, beyond discovery. |
| Standalone launcher | Set `KIT_MCP` on the Harness server process. Pin the same exact HTTPS resource URL, or loopback in development. A saved user server stays inactive. |
| Guided walkthrough | Server-side MCP client using the demo’s current authorized Kit pass → the same Kit resource. Tag the sequence as scripted. No model is required for deterministic setup steps. |
| Claude, Codex and ChatGPT | Each supported client authenticates to that Kit URL using its own OAuth grant. No Harness service is required for these independent clients. |

**Isolation test.** Record outbound destinations separately for the agent, the script, the credential proxy, Kit and the native editors. The first two must have no direct product agent calls. Permit the proxy to call Access and Kit. Only Kit delegates each agent action to an individual product. Verify no direct fallback during outages, revocation or schema errors. Leave login, registration, health, internal parser calls and user-driven native editor traffic on their intended interfaces.

### Walkthrough migration map

These are candidate tool names to verify against authorized discovery. The CRM and Kanban entries are proposed additions. Preserve one durable story checkpoint per effect and show skipped optional stages explicitly.

| Stage | Proposed calls through Kit | Assertion |
|---|---|---|
| Source | Internal parser followed by `brain_feed`, `brain_search`, `brain_open` | Original source and passage match. No duplicate source on resume. |
| Data | `tables_create_base`, `tables_edit_base`, `tables_read_records` | Stable base and record references, correct values and one history entry per intended write. |
| Work | `kanban_project`, `kanban_commit`, `kanban_history` | One task with the authorized record reference and correct actor. Check a lost reply and restricted viewer. |
| Relationships | `crm_settings`, `crm_search`, `crm_get`, `crm_log_interaction`, `crm_history` | Use a synthetic contact. Confirm one meeting with one follow-up on replay and verify a restricted deal stays inaccessible through task links. No shared board write without a separate approved step. |
| Analysis | `office_create`, `office_fetch`, `office_edit`, `office_open` | Preserve seen evidence. Compare the cells calculated by Office with the input figures. |
| Plan | `whiteboard_create_board`, `whiteboard_edit_board`, `whiteboard_read_board`, `whiteboard_check_board` | Verify object identities and revision, conflict path and matching preview. |
| Publication | `sites_create_site`, `sites_write_data`, `sites_query_data`, `sites_get_site`, `sites_preview_site` | Stop at preview. Only after trusted approval call `sites_publish_site` with site, version, expected_draft and expected_live. |
| Media | `video_create_video`, `video_open_video`, optional `video_start_render` and `video_render_status` | Cut ID and revision match. A render can be skipped or resumed without duplicate jobs. |
| Personal | `memory_remember`, `memory_recall` | Explicit opt-in only. Exclude private content from shared reports. |
| Final chat | Harness uses Brain and Tables through `agent-kit` | Verify successful calls and the answer against product state. For smaller installations use an equivalent task restricted to available products. |

### Host matrix

Record pass, fail, unsupported or untested for every capability on a dated host build, OS and account policy. A simulated frame or adapter test cannot certify the desktop app.

| Surface | Evidence required |
|---|---|
| Claude Desktop | Remote consent, refresh, Home, panel placement, callbacks, handoff and reconnect. Qualify Claude Code separately. |
| Codex app | Generated plugin and direct MCP configurations where available, hidden app-only tools, structured results, write prompts, view restoration and restart. Test the Harness app-server adapter separately. |
| ChatGPT | Custom app eligibility, workspace action settings, scopes, entry points, callback policy, size and fallback on the actual account type. |
| Demo | Provider adapter conformance, authorized story egress, denial and reload. Require U2 only to claim interactive in-chat MCP Apps. |
| Tools only | Open and edit by ID, recover conflicts and inspect outcomes with no view, privileged extension or chat-message callback. |

For each interactive surface test a cold start, old view after upgrade, readonly controls, late response, denial while typing and closed-frame cleanup. A host decides placement. The panel must always be optional for completing the product action.

## Release gates and operating procedures

### How to make an independent change

1. Write a failing behavior test through the existing product surface. List affected actions, callers, scopes, projections, error codes, stored state and existing views. Decide if an old reader can safely ignore the change.
2. Ship additive storage and compatible readers first. Keep migrations append-only, preserve prior IDs and use the product’s repository-specific runner. Verify both old and new processes can operate on the migrated store. If that is impossible, schedule a fenced migration with a tested forward recovery.
3. Deploy the producer with the capability disabled. Run its actual packaged server against the current and previous supported Access and Kit versions. Compare the authorized reader and writer catalogs and attempt a call through a warm gateway.
4. Activate in one test organization. Record the exact versions of client, gateway, policy, producer, schema, view and adapter plus the consent and feature profile. Promote only after the target gate passes.
5. Observe usage of old contracts and aliases during the agreed support window. Remove old readers last. Test older clients with one old panel, expired approval, a role downgrade and a gateway restart. Keep prior artifacts and codes for interpreting past audit events.

### Test entry points

Use each repository’s declared package manager and lockfile. The commands are entry points for future implementation PRs. They do not represent results of new features. Build sibling dependencies and browser assets as the corresponding workflow requires.

| Repository | Commands and important additional cases |
|---|---|
| Agent Kit | `pnpm check`, `pnpm pilot`, `pnpm suite` with matching Chromium, Docker and the required sibling builds. Add combined nine-product and rolling-upgrade jobs. |
| Demo | `pnpm check:releases`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm kit:build`, `pnpm test:integration`. Use disposable state and a scripted provider for repeatability. |
| Access | `pnpm check`, `pnpm --filter @agent-access/node test:containers`. Add consent UI, organization switching, PostgreSQL and connection revocation cases. |
| Harness | `pnpm check` and `pnpm test:sandbox`. Run the three actual vendor programs with scripted models for adapter changes. Check the full lifecycle, proxy, schema and credential boundary. |
| Kanban | Node 24 and pnpm 11.25.0 at the reviewed revision. `pnpm check`, `pnpm test:browser`, `pnpm pack` and a clean package install. Verify the managed port differs from Kit. |
| CRM | Node 24.15+ and npm. Run `npm ci`, `npm run build`, `npm test` and `npm run test:browser`. Exercise HTTP, stdio and delegated MCP. Test offline review, receipt retirement, restore to a separate file, token revocation, organization binding and restricted deals. |
| Tables and Whiteboard | In each repository run `pnpm check`. Add direct/API/MCP behavior parity, upgrade, lost-reply, restart and callback tests. |
| Office | Use Bun 1.5.0 for this snapshot and its repository runner. Begin with focused `bun run test` paths plus strict affected type, lint and formatting checks. Follow the current coordination rules for full verification and capability evidence. |
| Sites | `pnpm check` plus the deployment-specific database, preview and real publish-pointer tests on isolated data. |
| Video | `pnpm check`, `pnpm test:browser`, `pnpm test:panel`. Run a real FFmpeg render and qualify the relevant host separately. |
| Brain | `pnpm typecheck`, `pnpm lint`, `pnpm test`. Use isolated pgvector and file-store tests. Run the repository’s retrieval evaluations for changed tools under an approved budget. |
| Memory | `pnpm run check`. Include migration hashes, opt-in, mute, actor isolation, deletion, hook latency and redaction. |
| Doc Parser | `pnpm check` and configured isolated service tests. Verify pinned images and worker isolation. |
| Docs | `pnpm build`. Check installation snippets, correction to Tables retry behavior, links, diagrams and current support claims. |

### Load and failure drills

Use the same dataset, hardware, active users and credentials for direct and managed tests. Begin with one, two, eight and nine products. Vary the granted subset independently from the installed set. Run cold and warm discovery, idle and visible panels, independent objects and competing editors, then increase concurrency until a budget is approached. Record all assumptions with each run.

| Drill | Required observation and release decision |
|---|---|
| Fan-out and polling | Record calls to Access per operation, serialized schemas, open-view time, idle reads and hidden-panel traffic. Investigate any new unrelated product request on a named call. The reviewed warm Tables call made two agent checks and one delegation. |
| Service unavailable | Lose a product before discovery, midway through a page and after dispatch. Keep healthy tools usable and show partial state. Lose Access and verify protected calls stop. No stale display may authorize a write. |
| Storage failure and restart | Crash after commit before response, during outbox delivery and mid-render. Verify receipts, single-writer ownership and bounded replay. Restore database and object storage at a consistent point and reconcile later authorizations. |
| Rolling upgrade | Run an old and new gateway simultaneously. Change schema, grant, tool visibility, aliases and a panel URI. A refreshed client cannot invoke a retired action. An old panel either completes a compatible request or reopens safely. |
| Tenant isolation | Saturate one organization and one hot object. Measure queue fairness, rejected calls, memory and Access write rate. Compare unaffected tenants with the baseline. |
| Agent quality | Test lookup, cross-client handoff, stale edit, denied link, conflict resolution, partial workflow and publication refusal. Record first valid tool, completion, turns, invalid calls and repeated effects across clients. |

**Hard stop conditions.** Stop rollout on unauthorized access, silent authority expansion, sensitive data in telemetry, ambiguous dispatch, silent data loss, duplicate committed effects under a replay guarantee, unreported audit loss or a falsely complete catalog. Disable the affected operation or integration first. Do not require a whole-suite outage for a local product incident.

**Numeric budgets.** Before a customer pilot, release engineering and the deployment owner record maximum concurrent users, workload mix, required throughput, p95/p99 latency, error allowance, audit delivery lag, restore time and acceptable data-loss window. Use R3 to measure each against the declared envelope. Do not sign off on an unspecified capacity promise. The seven-product discovery sample measured 187,838 serialized bytes for a writer and 95,488 for a viewer. Neither is a token count or an eight-product target.

### Recovery sequence

1. Stop admission for the affected action, product or cohort. Revoke sensitive authorization at Access first when rights are wrong. Drain or terminate workers with fencing so a late writer cannot replace a newer result.
2. Preserve the release manifest, policy revision, sanitized traces, outstanding keys and job checkpoints. Query the authoritative store for uncertain effects before allowing any new retry.
3. Restore the last compatible reader, producer or view. Keep additive migrations, outbox records and receipt readers. If data recovery is essential, restore to isolated storage, compare post-snapshot writes and reapply later revocations before reconnecting traffic.
4. Verify read, write, conflict, revocation, outcome lookup and cross-product link behavior on the affected subset. Reconcile pending operations, document remaining gaps and restart the smallest cohort first.

### What closes the project

For each package attach the implementation revision, named reviewer, passing test evidence, applicable compatibility report and recovery exercise. For every customer-facing feature record its product set, grant profile and supported clients. A deferred capability remains explicitly disabled or unclaimed. The final handoff includes an install guide, an upgrade and recovery runbook, a product-onboarding example based on Kanban, example cross-product references, a host matrix and dashboards with named operational owners.

## Reviewed source revisions

File links identify starting points at the inspected commits. A proposed capability may require new code. The revision list records the planning baseline. Generate a new tested manifest for release. Repository access may be required for the source links.

- [agent-kit · `318b83d32`](https://github.com/levanify/agent-kit/tree/318b83d3264d95c47d9acea76e5db3918d9b5835)
- [agent-kit-demo-app · `e1f564957`](https://github.com/levanify/agent-kit-demo-app/tree/e1f564957256eec66030fa17142a45bfb3c9e1ea)
- [agent-kit-docs · `313a4f90e`](https://github.com/levanify/agent-kit-docs/tree/313a4f90ebe33229c0d178b62705b4268155ce35)
- [agent-access-sdk · `ed6c0dc9d`](https://github.com/levanify/agent-access-sdk/tree/ed6c0dc9d8d7325bfafeedbe3ddfb56247258fe6)
- [agent-harness-sdk · `13df94545`](https://github.com/levanify/agent-harness-sdk/tree/13df9454549342887d0fdfb633f4e6451f8809aa)
- [agent-tables-sdk · `cbcb056ab`](https://github.com/levanify/agent-tables-sdk/tree/cbcb056ab83842fec71c8f11f8a149122aa6c6f6)
- [agent-whiteboard-sdk · `b62fd521b`](https://github.com/levanify/agent-whiteboard-sdk/tree/b62fd521b02d0cca215466a478da50b7c27c98ec)
- [agent-office-sdk · `18cca26dc`](https://github.com/levanify/agent-office-sdk/tree/18cca26dc1237233e4807e4ace9daf87183b90a8)
- [agent-sites-sdk · `1f22c9843`](https://github.com/levanify/agent-sites-sdk/tree/1f22c9843ca3ccacdf5d8263d45a3457b59f97a0)
- [agent-memory-sdk · `f86d13e57`](https://github.com/levanify/agent-memory-sdk/tree/f86d13e57b9343b8b53c5dd29f275e8b91b7daa1)
- [agent-brain-sdk · `9fb45522e`](https://github.com/levanify/agent-brain-sdk/tree/9fb45522e711ab44019258d0074008aa89735f8b)
- [agent-video-sdk · `9a69467c8`](https://github.com/levanify/agent-video-sdk/tree/9a69467c856c4cd51f261be1516a9516ec4f0b05)
- [agent-kanban-sdk · `c2c22cbe6`](https://github.com/levanify/agent-kanban-sdk/tree/c2c22cbe61cdda981f94f8ed46a89f00da158d9b)
- [agent-crm-sdk · `c16c844a4`](https://github.com/levanify/agent-crm-sdk/tree/c16c844a4779e709672a65dc053fddec3c74131e)
- [agent-doc-parser-sdk · `b90b1cac1`](https://github.com/levanify/agent-doc-parser-sdk/tree/b90b1cac118427866f2ae7b35961cd084098c78b)
