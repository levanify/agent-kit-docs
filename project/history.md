<script setup>
import { withBase } from "vitepress";
</script>

# Earlier plans

These archived documents describe Agent Kit **before 30 December 2026**. Several architectural decisions changed during implementation, so don't use them as current instructions—they're kept here for historical context.

| Document | Description |
| --- | --- |
| <a :href="withBase('/plan/agent-kit-design-review.html')" target="_self">Design review</a> | Architecture diagrams and review of the first version of Kit |
| <a :href="withBase('/plan/agent-kit-implementation-plan.html')" target="_self">Implementation plan</a> | Original build plan and sequencing (also available as <a :href="withBase('/plan/agent-kit-implementation-plan.md')" target="_self">Markdown</a>) |
| <a :href="withBase('/plan/agent-kit-implementation-backlog.csv')" target="_self">Tasks</a> | The same plan formatted as a CSV backlog |

## What changed since then

- **Centralized products and permits.** Products and permits now live in Access rather than static config on Kit, so adding a product no longer requires reconfiguring Kit.
- **Connect assistants once.** Users connect a chat app once and automatically receive newly permitted work products instead of reconnecting for each addition.
- **Unified audit log.** Agent activity is logged centrally in Access, including calls made directly to products without Kit.
- **Postgres for every product.** Most products kept their data in a SQLite file. Now it is in Postgres, built in or on a server. [What each product needs](/integrate/data) has the details.
- **Automatic CRM sync.** CRM pulls organizations and users straight from Access instead of requiring manual account linking.

See [How it fits together](/integrate/how-it-fits) for the current architecture.
