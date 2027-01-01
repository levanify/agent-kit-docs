---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: b4320e424015459a -->

# Doc Parser: everything it offers

Version 0.4.0: 11 functions. [About Doc Parser](/sdks/doc-parser)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-doc-parser-sdk/blob/main/catalogue.json) names them.

## Functions

What the packages export.

### `@agent-doc-parser/client`

- `docParser`
- `docParser().parse`
- `docParser().reads`
- `docParser().ready`
- `DocParserError`

### `@agent-doc-parser/client/effect`

- `DocParser`
- `DocParser.layer`
- `DocParser.make`
- `FileUnreadable`
- `ParserRefused`
- `ParserUnavailable`
