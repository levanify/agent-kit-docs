# Whiteboard

A board that people and agents draw on together: boxes, arrows, sticky notes, charts, mind maps, and diagrams from text.

[Source](https://github.com/levanify/agent-whiteboard-sdk) · [v%whiteboard%](https://github.com/levanify/agent-whiteboard-sdk/releases/tag/v%whiteboard%) · Node 26 · port 4400 · [everything it offers](/reference/sdks/whiteboard)

**Use it when** something is easier to see than to read: a process, a plan, a workshop.

[Start it](https://github.com/levanify/agent-whiteboard-sdk#try-it) · [For agents and code](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/agents.md) · [In your own app](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/developers.md) · [Run a server](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/running-a-server.md) · [Files in and out](https://github.com/levanify/agent-whiteboard-sdk/blob/main/docs/files.md)

## How an agent draws

1. `read_board` gives what is there, and the `revision`.
2. `edit_board` with that revision, and all edits that belong together. A diagram in [Mermaid](https://mermaid.js.org) text becomes boxes and arrows that people can move.
3. `look_at_board` gives a picture, as people see it.
4. `check_board` finds what overlaps, is cut off or is hard to read.

It need not work out places. It can put things anywhere near, and end with `layoutFrames`.

## Who may do what

| Role | |
| --- | --- |
| Viewer | Look, search, export, see the history, copy |
| Commenter | Also comment, react and vote |
| Editor | Also change the board, run votes and the timer |
| Owner | Also share, and move to the trash |

::: warning The history shows what was deleted
Everybody who can open a board can read its whole history. If there were secrets on it, make a new board from it and share that one.
:::

## Limits

- One server for the same boards.
- There is no limit for all boards together, so watch the disk.
