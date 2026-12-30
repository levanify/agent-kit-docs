# CRM

[Release v0.2.0](https://github.com/levanify/agent-crm-sdk/releases/tag/v0.2.0) · [Managed architecture](/integrate/managed)

CRM holds companies, deals and follow-ups. Its repository requires access. The public walkthrough can run without it.

## Choose the correct endpoint

Standalone clients use the CRM server's native interface. A managed Kit installation uses `/kit/mcp`, which presents unqualified names. Kit exposes `crm_get` and other actions to an authorized client.

Bind the workspace to the exact Access issuer, project and organization. Link each signed-in person to the correct CRM member, then check the member's role, team and record visibility on every request. Keep explicit linking under administrator control. Only the isolated demo provisions its synthetic owner on a fresh database.

## Check the boundary

Create a private deal and add an opaque link to a task. A colleague with access only to the task can open the task and must be refused when resolving the deal. Test the same link after membership is removed. Do not copy deal details into a less restricted task.
