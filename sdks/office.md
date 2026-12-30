# Office

Spreadsheets, documents and slide decks that people and agents edit together. It opens and saves Excel, Word and PowerPoint files.

[Source](https://github.com/levanify/agent-office-sdk) · [v%office%](https://github.com/levanify/agent-office-sdk/releases/tag/v%office%) · Bun 1.5 and Docker · port 4100 · [everything it offers](/reference/sdks/office)

**Use it when** the result has to be a file: a model with formulas, a report, a deck.

::: warning Keep the original of every file that matters
Not every feature has been compared with Microsoft Office. See [what exists, and how far it is proven](https://github.com/levanify/agent-office-sdk/blob/main/docs/status.md).
:::

[Start it](https://github.com/levanify/agent-office-sdk#run-the-app-locally) · [For agents and code](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/agents.md) · [Put it in your app](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/put-it-in-your-app.md) · [Run it on a server](https://github.com/levanify/agent-office-sdk/blob/main/docs/guide/run-it.md)

## How an edit works

Nobody changes a number that they have not seen in its present state:

1. **Read** what you will change. The answer has `revision`, `request` and `seen`.
2. **Edit** with these three, and a new `changeId`.
3. If somebody changed the same place in between, the edit is refused, and says who changed what. Read again.

An agent can also work in a draft. The file stays as it is until the draft is merged. If both sides changed the same number, a person decides.

## Good to know

- `setSize` takes points or `"fit"`, and not characters as in Excel. Give points for a column of new formulas, because `"fit"` can make it too narrow.
- A cell says whether it is `typed`, `calculated` or `empty`, so an old number never looks like a current one.

## Limits

- Editing PDF files, and the add-ins for Excel and PowerPoint, are previews.
- Plan for 4 GB of memory for the server, and 2 GB for each of its two helpers.
