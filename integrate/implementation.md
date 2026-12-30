---
title: Agent Kit implementation plan
description: A staged roadmap for nine independently installed products, one sign-in per client and workflows across SDKs.
---

<script setup>
import { withBase } from 'vitepress'
</script>

# Agent Kit implementation plan

::: tip Release update
The original review and plan capture the baseline before implementation. Follow the [managed architecture](/integrate/managed) for the current call path, [Mail review](/sdks/mail) for the new standalone beta and [release matrix](/project/releases) for version pins.
:::


<a :href="withBase('/plan/agent-kit-implementation-plan.html')" target="_blank" rel="noopener"><strong>Open the interactive plan</strong></a> · <a :href="withBase('/plan/agent-kit-design-review.html')" target="_blank" rel="noopener">Read the SDK review</a>

<a :href="withBase('/plan/agent-kit-implementation-backlog.csv')" download>Download the CSV backlog</a> · <a :href="withBase('/plan/agent-kit-implementation-plan.md')" download>Download the plan in Markdown</a>

The plan covers **nine product SDKs, three supporting SDKs and 15 existing repositories**. Filter its 44 work packages by objective, repository or readiness. Each package identifies dependencies, source files, acceptance tests and a recovery path. Checkmarks stay in your browser. They are personal notes and do not indicate release status.

## Where the architecture stands

The [original architecture guide](./architecture) covers the seven-product baseline. The [current implementation](./managed#what-the-beta-implements) adds managed support for Kanban and CRM. The [Mail review](/sdks/mail) covers a separate HTTP-only beta.

| Question | Decision |
|---|---|
| Do we need another repository? | No. Keep versioned contract fixtures and the compatibility runner in Agent Kit. Product-specific rules and data stay with the SDK that owns them. |
| Can a customer install only CRM? | CRM runs standalone today. For a managed installation, start Access, Kit and CRM. Add Harness for hosted chat. Other products remain optional. |
| How many times should a user sign in? | Once per client and selected organization for the approved products. An independent app needs its own grant. Preserve separate choices for personal Memory and publishing. |
| Can a task expose a restricted deal? | Store an opaque reference. Recheck the current viewer’s rights at CRM when opening it. Never put hidden deal fields into the shared task. |
| What happens if one product fails? | Keep unrelated tools usable. Show incomplete discovery and uncertain writes. Reconcile each step with product history before retrying. |

## Delivery order

| Phase | What to prove before moving on |
|---|---|
| 00 · Baseline | Reproduce the defects, freeze the build set and correct retry advice. |
| 01 · Gateway | Complete discovery, enforce current permissions and resolve each callback to one owner. |
| 02 · First product | Install Tables alone and follow one authorized edit to a durable product receipt. |
| 03 · Demo | Send both Harness chat and scripted agent actions through the same Kit MCP endpoint as external hosts. Keep human editors on product interfaces. |
| 04 · Interoperability | Add Kanban and CRM. Resolve restricted records safely and resume a multi-product action after a lost reply. |
| 05 · Products and UI | Exercise independent upgrades, versioned panels, tool-only fallback and the complete managed walkthrough. |
| 06 · Qualification | Test real client versions, outages and restore procedures before a staged rollout. |

For the original sequencing, start with **B1–B3** and follow the dependencies in the <a :href="withBase('/plan/agent-kit-implementation-plan.html#work')" target="_blank" rel="noopener">work packages</a>. Continuous synchronization and a full interactive MCP Apps host inside the demo are conditional. Chat and scripted actions over MCP are in the core plan.

## What remains to verify

The [configuration tests](https://github.com/levanify/agent-kit-demo-app/blob/v0.2.0/test/managed.test.ts) generate **511 nonempty product selections** and check gateway endpoints, policy grants and personal Memory isolation. Runtime tests cover a smaller set. See the [release matrix](/project/releases#verification-scope) for the distinction.

Before an existing CRM workspace joins, confirm its Access organization, member mappings and historical privacy review. Before claiming client support, record actual Claude, ChatGPT and Codex versions, account policies and behavior for tools, read-only views and interactive callbacks separately.
