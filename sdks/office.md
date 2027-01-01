# Office

Spreadsheets, documents, and slide decks that people and agents edit together—with native support for opening and saving Excel, Word, and PowerPoint files.

[Source](https://github.com/levanify/agent-office-sdk) · [v%office%](https://github.com/levanify/agent-office-sdk/releases/tag/v%office%) · Bun 1.5 and Docker · port 4100 · [Full reference](/reference/sdks/office)

**Use Office when** your deliverable needs to be a real file: a financial model with formulas, a formatted report, or a presentation deck.

::: warning Keep backups of important originals
Not every Microsoft Office feature has been verified for exact parity. Check [what exists and how far it is proven](https://github.com/levanify/agent-office-sdk/blob/main/docs/status.md).
:::

[Get started](https://github.com/levanify/agent-office-sdk#run-the-app-locally) · [For agents and code](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/agents.md) · [Embed in your app](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/put-it-in-your-app.md) · [Self-hosting](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/run-it.md)

## How safe edits work

Nobody—human or agent—can overwrite a cell without having seen its current value:

1. **Read** the region you plan to change. The response includes `revision`, `request`, and `seen`.
2. **Edit** by sending those three tokens back along with a new `changeId`.
3. If someone modified the same region in the meantime, the edit is rejected with details on who changed what—read the latest state and try again.

Send the `seen` and `revision` of the latest reply with each edit. An edit is also refused when its slide, paragraph, or cell number now means something else, or when it would undo an earlier edit of the same task.

Agents can also work in an isolated draft, leaving the live file untouched until the draft is merged. If both sides edited the same cell, a person resolves the conflict.

## Good to know

- `setSize` takes points or `"fit"` (not Excel character widths). Pass an explicit point width for columns containing new formulas, since `"fit"` can size them too narrowly.
- Every cell reports whether its value is `typed`, `calculated`, or `empty`, so stale cached values can't masquerade as fresh calculations.
- A program can draw a slide as a PNG or JPEG without running the Office server. [This guide](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/use-a-deck-without-a-server.md) shows how.

## Limitations

- Stopping the server cuts off answers. A change that had begun is saved. Send it again with the same `changeId`, and it isn't done twice.
- PDF editing and the Excel and PowerPoint add-ins are early previews.
- Budget 4 GB of RAM for the main server, plus 2 GB for each of its two helper services. If everything runs in one container, give it 8 GB, and at least 4 GB.
- With files [in a bucket](/integrate/data#files), nothing that has to last is on the disk of the server. The commands to back up, restore, and move an organization then don't work.
