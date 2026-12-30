<script setup>
import { withBase } from "vitepress";
</script>

# Older plans

These describe Agent Kit **before 30 December 2026**. Much of it was built in another way, so do not follow them. They are kept to show how we got here.

| | |
| --- | --- |
| <a :href="withBase('/plan/agent-kit-design-review.html')" target="_self">Design review</a> | How Kit looked in its first version, with drawings |
| <a :href="withBase('/plan/agent-kit-implementation-plan.html')" target="_self">Implementation plan</a> | What was to be built, in which order. Also as <a :href="withBase('/plan/agent-kit-implementation-plan.md')" target="_self">text</a> |
| <a :href="withBase('/plan/agent-kit-implementation-backlog.csv')" target="_self">Tasks</a> | The same as a table |

What is different now:

- **Products and permits** are kept in Access. They were settings of Kit, and every new product needed a change there.
- **People** connect an app once, also for products that come later. They had to connect it again for each new one.
- **What agents did** is in Access too, also without Kit.
- **CRM** takes organizations and people from Access. Somebody had to link them by hand.

[How it fits together](/integrate/how-it-fits) says how it is today.
