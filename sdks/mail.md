# Mail architecture review

[Mail 0.1.0-beta.1](https://github.com/levanify/agent-mail-sdk/tree/99fe026) is a standalone email client. It has a browser UI, TypeScript HTTP client, server and two provider adapters. The repository is visible on GitHub. Its release is a private beta. **There is no Mail MCP endpoint in this version.**

## What happens when you send

<div style="overflow-x:auto;margin:24px 0">
<svg viewBox="0 0 760 432" style="width:100%;min-width:610px;background:#102639;border-radius:14px" role="img" aria-label="Mail sequence from browser review to account authorization, durable submission reservation, provider request and Sent verification">
<defs><marker id="arrMail" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#63ddc6"/></marker></defs>
<g fill="#e7f4fc" font-size="15" font-weight="600" text-anchor="middle">
<text x="82" y="36">Browser</text><text x="274" y="36">Mail service</text><text x="476" y="36">SQLite</text><text x="674" y="36">Gmail / Graph</text></g>
<path stroke="#65849a" stroke-dasharray="4 5" d="M82 53V401 M274 53V401 M476 53V401 M674 53V401"/>
<g fill="none" stroke="#63ddc6" stroke-width="2" marker-end="url(#arrMail)">
<path d="M82 95H274"/><path d="M274 150H476"/><path d="M274 203H674"/><path d="M674 258H274"/><path d="M274 311H476"/><path d="M274 374H82"/></g>
<g font-size="13.5" fill="#eff6ff" text-anchor="middle">
<text x="178" y="84">Review draft + key</text><text x="375" y="139">Reserve submission</text><text x="474" y="192">Send provider draft once</text><text x="474" y="247">Accepted, rejected or uncertain</text><text x="375" y="300">Record outcome</text><text x="178" y="363">Show delivery status</text></g>
<rect x="317" y="339" width="394" height="59" rx="8" fill="#23455b"/><g font-size="13" fill="#a4eadd"><text x="332" y="362">A missing response does not authorize a resend.</text><text x="332" y="382">Check the original submission and Sent copy.</text></g>
</svg>
</div>

| Boundary | Implementation | What to preserve |
| --- | --- | --- |
| App session | [server.ts](https://github.com/levanify/agent-mail-sdk/blob/99fe026/src/server.ts) resolves the signed-in owner or an isolated demo browser. | An organization alone conveys no mailbox rights. |
| Provider connection | [auth.ts](https://github.com/levanify/agent-mail-sdk/blob/99fe026/src/auth.ts) handles OAuth, PKCE and grant refresh. | Connecting a Kit app cannot replace mailbox authorization or tenant approval. |
| Operations | [service.ts](https://github.com/levanify/agent-mail-sdk/blob/99fe026/src/service.ts) serializes work per account and checks ownership, sender and draft revision. | Keep independent accounts responsive. Recheck the account and revision before any side effect. |
| Persistence | [store.ts](https://github.com/levanify/agent-mail-sdk/blob/99fe026/src/store.ts) stores encrypted records, scopes pagination and reserves submissions. | A retry of the same submission must identify the same draft and revision. |
| Providers | [Gmail](https://github.com/levanify/agent-mail-sdk/blob/99fe026/src/gmail.ts) uses history and [Graph](https://github.com/levanify/agent-mail-sdk/blob/99fe026/src/graph.ts) uses folder deltas. | Preserve provider-specific identifiers, recovery and rate-limit behavior. |
| Content | [content.ts](https://github.com/levanify/agent-mail-sdk/blob/99fe026/src/content.ts) handles untrusted message contents. | Sanitizing HTML protects rendering. Quoted instructions and attachments remain untrusted data for a model. |

## Findings for contributors

1. **Keep mailbox grants separate.** A personal product needs a per-account allowlist and operation scopes. A work wildcard must never grant inbox access. Keep subjects, recipients, snippets and message bodies out of shared Home results, links, logs, Memory and Brain by default.
2. **Treat provider acceptance as a separate state.** The service reserves a submission before the provider call. A lost Gmail response can leave no provider message ID for automatic reconciliation. Show the uncertain result and let the person inspect Sent. Never generate a new key to make that warning disappear.
3. **Guard against edits in another mail client.** The code checks the stored draft revision, then submits by provider draft ID. A second client could edit between those operations. Require a new review on any detected drift. Test the provider's actual concurrency guarantees before allowing agent submission.
4. **Scale account work deliberately.** The per-account executor is local to a process. A second replica needs distributed ownership of account operations and synchronization checkpoints. The local summary search filters and sorts before slicing a page. Benchmark large mailboxes before choosing an indexed read model.
5. **Treat live qualification separately.** The [release gates](https://github.com/levanify/agent-mail-sdk/blob/99fe026/docs/release.md) require provider registrations, permission and tenant checks, delivery verification and external review. Review the [provider restrictions](https://github.com/levanify/agent-mail-sdk/blob/99fe026/docs/design.md#gmail-agent-access-and-launch-policy) for the intended deployment before routing Gmail data through any model.

## Proposed integration order

Start with a private launcher and synthetic accounts. Next add selected-account search and read-only thread opening. Recheck access on every read and return scoped citations. Only then add a replay-safe reply draft that opens in Mail's review screen. Keep sending, bulk actions, exports and automatic cross-product indexing disabled for agents during the pilot.

Test a public task pointing to a private email, an account removed mid-turn, a second browser changing a draft, two simultaneous workers, provider throttling and an ambiguous send result. A colleague who can read the task must learn nothing about the mailbox from it.
