# Whiteboard

A shared canvas for people and agents: boxes, arrows, sticky notes, charts, mind maps, and editable diagrams generated from text.

[Source](https://github.com/levanify/agent-whiteboard-sdk) · [v%whiteboard%](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v%whiteboard%) · Node 26 · port 4400 · [Full reference](/reference/sdks/whiteboard)

**Use Whiteboard when** an idea is easier to map visually than explain in prose—workflows, architectures, plans, or team workshops.

[Get started](https://github.com/levanify/agent-whiteboard-sdk#try-it) · [For agents and code](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/agents.md) · [Embed in your app](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/developers.md) · [Self-hosting](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/running-a-server.md) · [Import and export](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/files.md)

## How agents draw

1. `read_board` returns the current contents and `revision`.
2. `edit_board` applies related changes atomically using that revision. [Mermaid](https://mermaid.js.org) text automatically converts into native boxes and arrows that humans can drag and edit.
3. `look_at_board` captures a visual snapshot of what people see.
4. `check_board` detects overlapping shapes, clipped labels, and readability issues.

Agents don't have to calculate exact pixel coordinates—they can place elements roughly and finish with `layoutFrames` to tidy up the layout.

## Roles and permissions

| Role | Capabilities |
| --- | --- |
| Viewer | View, search, export, inspect history, and duplicate |
| Commenter | Everything above, plus comment, react, and vote |
| Editor | Everything above, plus edit the board and run voting sessions or timers |
| Owner | Everything above, plus share and move to trash |

::: warning Version history preserves deleted content
Anyone who can open a board can inspect its full edit history. If sensitive information was ever placed on a board, copy the clean content to a brand-new board and share that one instead.
:::

## Limitations

- One copy of the server for each database, also with a [Postgres server](/integrate/data).
- No global storage quota across boards—watch the size of the database.
