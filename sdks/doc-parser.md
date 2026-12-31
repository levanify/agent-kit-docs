# Doc Parser

Turns files into text that a model or a search can use: PDFs with their layout, tables, scans, photos of documents, Office files. [Docling](https://docling.ai) does the reading, on your own machine.

[Source](https://github.com/levanify/agent-doc-parser-sdk) · [v%doc-parser%](https://github.com/levanify/agent-doc-parser-sdk/releases/tag/v%doc-parser%) · Docker, about 8 GB of memory · port 5001 · [everything it offers](/reference/sdks/doc-parser)

**Use it when** people give you files and you need what is in them. It keeps nothing.

[Start it](https://github.com/levanify/agent-doc-parser-sdk#start-it) · [Use it from code](https://github.com/levanify/agent-doc-parser-sdk#use-it) · [Sizes, more workers and failures](https://github.com/levanify/agent-doc-parser-sdk/blob/main/docs/self-hosting.md)

The first start downloads several gigabytes. `http://localhost:5001/ready` says when it can work.

## With Brain

[Brain](./brain) reads most documents itself. For photos, scans and PDFs with a layout, set `AGENT_DOC_PARSER_URL` and `AGENT_DOC_PARSER_KEY` on the server of Brain.

## Limits

- One key for everybody. Do not put it on the internet.
- No web page and no tools for agents. It is for your server.
- No people, so it does not need Access.
