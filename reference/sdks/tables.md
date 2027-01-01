---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 88eeeb3b3f59001b -->

# Tables: everything it offers

Version 0.11.0: 60 tools, 128 endpoints, 407 functions, 3 commands, 1 panel. [About Tables](/sdks/tables)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-tables-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `tables_`.

| | |
| --- | --- |
| `add_change_webhook` | Have every change of a base sent to an address, as it happens and in order: which records were added, changed or deleted, which fields changed with their new values, and new comments. |
| `add_comment_file` | Comment on a record with a file, or add the file to a comment of this person. |
| `add_file` | Add a file to a files field of a record, after the files it has. |
| `add_synced_table` | Add a table that is filled from a view of another base, or from a CSV address, and that follows it. |
| `ai_waiting` | Which records wait for AI, what went wrong in others, and how much of the limit for today is used. |
| `base_history` | Who changed what, newest first. |
| `bring_back` | Put things from the trash back where they were, with their values and links. |
| `cancel_ai` | Take back what still waits for AI in one field, and clear its problems. |
| `change_synced_table` | Change where a synced table is filled from, or how, and update it. |
| `change_view_link` | Change the password, the end or the CSV download of a link. |
| `create_base` | Make an empty base. |
| `duplicate_base` | Make a copy of a base with its records and files. |
| `edit_base` | Make a batch of edits, completely or not at all. |
| `edit_outcome` | Check the outcome of your operationKey before retrying a lost edit&#95;base reply. |
| `export_base` | The whole base as a file for import&#95;base. |
| `export_csv` | A table as CSV text, whole or as one view shows it. |
| `export_excel` | An .xlsx file, its bytes in base64: one table as a view shows it, a whole table, or every table with a sheet for each. |
| `find_duplicates` | Groups of records with the same values in all of the fields you name. |
| `import_base` | Make a new base from a file of export&#95;base. |
| `import_csv` | Make a table from CSV text with headings in the first line. |
| `import_excel` | Make a table from each sheet of an .xlsx file, with headings in the first row. |
| `import_records` | Bring rows of CSV or Excel into a table that is there already: add them, or change the records that match. |
| `list_bases` | The bases this person can open, newest change first. |
| `list_change_webhooks` | Who hears about changes of a base, how many reports still wait, what went wrong, and why one stopped. |
| `list_connections` | What the steps "app", "email" and "send" of workflows can reach here: the services with their fields and what a connection to each needs, the connections of this base, the hosts this server sends to, and whether it can send email. |
| `list_edits` | What edit&#95;base can do, each with an example. |
| `list_functions` | The functions a formula field can use, each with an example and what it gives. |
| `list_synced_tables` | The tables of a base that are filled from elsewhere, with their last update and last problem. |
| `list_view_links` | The links that show a view of this base to anybody who has them, without an account. |
| `make_webhook` | A new address that sets off a workflow with "when": "webhook". |
| `mark_notifications_read` | Mark what this person was told as read. |
| `notification_settings` | What this person does not want to be told about, and whether they get emails about the rest. |
| `preview_replace` | What replace&#95;text would change, without changing it. |
| `read_base` | The tables with their fields and views, and the forms, pages (as "dashboards") and workflows. |
| `read_file` | The content of a file that read&#95;records shows: as text if it is text, else as base64. |
| `read_notifications` | What this person was told, newest first: comments that mention them, answers to them, comments on records they watch or made, records they were put in and changes of records they watch. |
| `read_record` | Open a single visible record by stable table and record IDs. |
| `read_records` | Records of a table, found by view, filter, search or ID. |
| `read_trash` | Tables, records, fields and views that were deleted in the last 30 days, with who and when. |
| `record_comments` | The comments on a record in threads, and the people of this base. |
| `record_history` | Who changed which field of one record, from what to what, newest first. |
| `remove_change_webhook` | Stop sending changes to an address. |
| `remove_connection` | Take a connection away. |
| `remove_view_link` | Remove a link to a view. |
| `rename_base` | Give a base another name. |
| `replace_text` | Find text in the records of a table, a view or a filter, and replace it. |
| `restore_version` | Put the whole base back as it was at a revision, also what other people changed since. |
| `run_ai_field` | Have AI write an AI field, for the blank records unless you say otherwise. |
| `run_workflow` | Run a workflow with "when": "pressed" on some records, as a person does with a button. |
| `set_connection` | Keep a connection to Slack, Teams, Discord, Google Chat, Jira, GitHub, Linear or Notion under a name, for the workflow step "app". |
| `set_form_password` | Ask for a password before a form shows its questions, or take the password away. |
| `set_notification_settings` | Change what this person is told about, in all of their bases. |
| `set_secret_header` | Keep a header with a key or password, such as Authorization, for everything the workflows of this base send to one host. |
| `share_view` | Make a link that shows one view to anybody who has it, without an account. |
| `summarize_records` | Count records or take the sum, average, min or max of a field, whole or split by another field. |
| `try_workflow` | What a workflow would do, step by step, for one record or with some JSON. |
| `undo_change` | Take back one change of this person or their agents. |
| `update_synced_table` | Bring a synced table up to its source now, without waiting for its next time. |
| `watch_record` | Watch a record for this person, or stop. |
| `workflow_runs` | What workflows did lately, newest first: each step, how long it took in milliseconds, what went wrong and what still waits to be sent. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `ALL /mcp`
- `DELETE /api/bases/:id`
- `DELETE /api/bases/:id/links/:link`
- `DELETE /api/bases/:id/sharing`
- `GET /api/bases`
- `GET /api/bases/:id`
- `GET /api/bases/:id/ai`
- `GET /api/bases/:id/change-hooks`
- `GET /api/bases/:id/files/:file`
- `GET /api/bases/:id/form-passwords`
- `GET /api/bases/:id/history`
- `GET /api/bases/:id/links`
- `GET /api/bases/:id/live`
- `GET /api/bases/:id/people`
- `GET /api/bases/:id/runs`
- `GET /api/bases/:id/secrets`
- `GET /api/bases/:id/sharing`
- `GET /api/bases/:id/syncs`
- `GET /api/bases/:id/syncs/from`
- `GET /api/bases/:id/tables/:table/csv`
- `GET /api/bases/:id/tables/:table/records/:record/history`
- `GET /api/bases/:id/trash`
- `GET /api/connecting`
- `GET /api/forms/:base/:form`
- `GET /api/inbox`
- `GET /api/inbox/settings`
- `GET /api/me`
- `GET /api/views/:token`
- `GET /api/views/:token/csv`
- `GET /api/views/:token/files/:file`
- `GET /app/:base/:page?`
- `GET /healthz`
- `GET /v1/bases`
- `GET /v1/bases/:base`
- `GET /v1/bases/:base/ai`
- `GET /v1/bases/:base/change-webhooks`
- `GET /v1/bases/:base/comments`
- `GET /v1/bases/:base/csv`
- `GET /v1/bases/:base/duplicates`
- `GET /v1/bases/:base/excel`
- `GET /v1/bases/:base/file`
- `GET /v1/bases/:base/files/:file`
- `GET /v1/bases/:base/history`
- `GET /v1/bases/:base/links`
- `GET /v1/bases/:base/outcome`
- `GET /v1/bases/:base/record-history`
- `GET /v1/bases/:base/records`
- `GET /v1/bases/:base/records/:table/:record`
- `GET /v1/bases/:base/replace`
- `GET /v1/bases/:base/summary`
- `GET /v1/bases/:base/syncs`
- `GET /v1/bases/:base/trash`
- `GET /v1/bases/:base/workflows/connections`
- `GET /v1/bases/:base/workflows/runs`
- `GET /v1/edits`
- `GET /v1/functions`
- `GET /v1/notifications`
- `GET /v1/notifications/settings`
- `GET /v1/openapi.json`
- `PATCH /api/bases/:id`
- `PATCH /api/bases/:id/links/:link`
- `PATCH /api/bases/:id/syncs/:table`
- `POST /api/bases`
- `POST /api/bases/:id/ai`
- `POST /api/bases/:id/ai/cancel`
- `POST /api/bases/:id/bring-back`
- `POST /api/bases/:id/change-hooks/remove`
- `POST /api/bases/:id/changes`
- `POST /api/bases/:id/connections`
- `POST /api/bases/:id/connections/remove`
- `POST /api/bases/:id/duplicate`
- `POST /api/bases/:id/files`
- `POST /api/bases/:id/form-passwords`
- `POST /api/bases/:id/links`
- `POST /api/bases/:id/press`
- `POST /api/bases/:id/restore`
- `POST /api/bases/:id/scripts`
- `POST /api/bases/:id/secrets`
- `POST /api/bases/:id/sharing`
- `POST /api/bases/:id/syncs`
- `POST /api/bases/:id/syncs/:table/update`
- `POST /api/bases/:id/trash`
- `POST /api/bases/:id/undo`
- `POST /api/bases/:id/watch`
- `POST /api/bases/:id/webhooks`
- `POST /api/bases/import`
- `POST /api/forms/:base/:form`
- `POST /api/forms/:base/:form/files/:field`
- `POST /api/forms/:base/:form/pass`
- `POST /api/forms/:base/:form/records`
- `POST /api/inbox/read`
- `POST /api/inbox/settings`
- `POST /api/views/:token/open`
- `POST /v1/bases`
- `POST /v1/bases/:base/ai/cancel`
- `POST /v1/bases/:base/ai/run`
- `POST /v1/bases/:base/change-webhooks`
- `POST /v1/bases/:base/change-webhooks/remove`
- `POST /v1/bases/:base/comments/files`
- `POST /v1/bases/:base/duplicate`
- `POST /v1/bases/:base/edits`
- `POST /v1/bases/:base/files`
- `POST /v1/bases/:base/forms/password`
- `POST /v1/bases/:base/import`
- `POST /v1/bases/:base/import-excel`
- `POST /v1/bases/:base/import-records`
- `POST /v1/bases/:base/links`
- `POST /v1/bases/:base/links/:link`
- `POST /v1/bases/:base/links/:link/remove`
- `POST /v1/bases/:base/rename`
- `POST /v1/bases/:base/replace`
- `POST /v1/bases/:base/restore`
- `POST /v1/bases/:base/syncs`
- `POST /v1/bases/:base/syncs/:table`
- `POST /v1/bases/:base/syncs/:table/update`
- `POST /v1/bases/:base/trash`
- `POST /v1/bases/:base/undo`
- `POST /v1/bases/:base/watch`
- `POST /v1/bases/:base/workflows/connections`
- `POST /v1/bases/:base/workflows/connections/remove`
- `POST /v1/bases/:base/workflows/run`
- `POST /v1/bases/:base/workflows/secrets`
- `POST /v1/bases/:base/workflows/try`
- `POST /v1/bases/:base/workflows/webhook`
- `POST /v1/bases/import`
- `POST /v1/hooks/:base/:workflow/:secret?`
- `POST /v1/notifications/read`
- `POST /v1/notifications/settings`

## Functions

What the packages export.

### `@agent-tables/engine`

- `LocalCopy`
- `Refusal`
- `Sight`
- `aboutContent`
- `addsUp`
- `afterStep`
- `aiDue`
- `aiOf`
- `allSteps`
- `appProblem`
- `appRequest`
- `apply`
- `areOffered`
- `asFilter`
- `asked`
- `atLeast`
- `authorName`
- `baseFromFile`
- `baselineIn`
- `baselinesFor`
- `baselinesOf`
- `branches`
- `broughtBack`
- `broughtIn`
- `canAsk`
- `canBeLane`
- `canBeProgress`
- `canFill`
- `canPair`
- `canPlace`
- `canReplace`
- `canType`
- `canWrite`
- `carryOut`
- `cell`
- `cellText`
- `chartOf`
- `cleanName`
- `colorsIn`
- `columnMade`
- `columnsFor`
- `commentParts`
- `commentWords`
- `counterText`
- `dateFieldsOf`
- `dayNumber`
- `dayText`
- `daysOf`
- `describeApps`
- `describeBase`
- `describeRecords`
- `distance`
- `dotsOf`
- `due`
- `duplicates`
- `durationText`
- `embedCode`
- `endOf`
- `exactDuration`
- `excelIn`
- `excelOf`
- `excelOfBase`
- `fieldFor`
- `fieldTakes`
- `fieldsIn`
- `fieldsOf`
- `figureOf`
- `fileOfBase`
- `filesIn`
- `filesNamed`
- `fillPrompt`
- `find`
- `findOffered`
- `findRecords`
- `fitting`
- `flatView`
- `formulaShown`
- `goneIn`
- `groupedPages`
- `groups`
- `groupsOf`
- `guessKind`
- `hasOptions`
- `hasRecord`
- `hasScripts`
- `hasStranger`
- `hasWords`
- `headingsOf`
- `howOf`
- `idsFrom`
- `importInto`
- `inOrder`
- `inboxText`
- `incomingCsv`
- `inkOf`
- `inputsOf`
- `inverse`
- `isAbout`
- `isAboutOthersViews`
- `isAsked`
- `isBy`
- `isByAi`
- `isChart`
- `isEmailAddress`
- `isLimited`
- `isList`
- `isNumeric`
- `isOwnLink`
- `isPicture`
- `isPoint`
- `isRefusal`
- `isSameUnit`
- `isSection`
- `isTimed`
- `isWorkedOut`
- `isZone`
- `keepRules`
- `keptIn`
- `limitedRequest`
- `limitedUndo`
- `lineOf`
- `linkBetween`
- `lookOf`
- `lookedUp`
- `lostIn`
- `lostInChart`
- `makerNames`
- `matcher`
- `mayChange`
- `measured`
- `measuredText`
- `meet`
- `mended`
- `mentionsIn`
- `minuteOf`
- `mixedIn`
- `mixedShown`
- `nameField`
- `nameOf`
- `needsRecord`
- `nextAfter`
- `nudged`
- `numberText`
- `onDay`
- `onlyFor`
- `openForm`
- `opensAsApp`
- `optionsIn`
- `outlineOf`
- `packFile`
- `packInk`
- `pagesFor`
- `passesAll`
- `peopleHere`
- `personName`
- `placeOf`
- `placeText`
- `placesOf`
- `planOf`
- `plannedIn`
- `pointOf`
- `prefilled`
- `problemsOf`
- `promptIn`
- `promptShown`
- `pushed`
- `pushesOthers`
- `query`
- `readChange`
- `readCsv`
- `readExcel`
- `readWhen`
- `readable`
- `recordChange`
- `recordsOf`
- `refuse`
- `replaced`
- `replacingEdits`
- `reportOf`
- `request`
- `reshaped`
- `reviewFor`
- `reviewed`
- `reviewedName`
- `rowsOf`
- `ruleField`
- `rulesIn`
- `safeAddress`
- `sameRules`
- `scalesOf`
- `scopeOf`
- `secondsIn`
- `seenBy`
- `seenChange`
- `seenInHistory`
- `settingEdits`
- `showsEach`
- `showsMore`
- `signedAs`
- `sizeOf`
- `sizeText`
- `slippedIn`
- `sourceOf`
- `sourceTable`
- `stepsOf`
- `submission`
- `summariesFor`
- `summary`
- `summaryIn`
- `summaryOf`
- `summaryText`
- `tableFrom`
- `tableFromCsv`
- `tableOf`
- `tablesFromSheets`
- `takenBack`
- `takesFrom`
- `templatesOf`
- `textOf`
- `threadsOf`
- `together`
- `touchedIn`
- `trashName`
- `tryOut`
- `undoOf`
- `valueIn`
- `wallTime`
- `wasAt`
- `weekday`
- `withMentions`
- `withPlace`
- `withoutSources`
- `wordsIn`
- `wouldLoop`
- `writable`
- `writeBaseExcel`
- `writeCsv`
- `writeExcel`
- `wroteIn`

### `@agent-tables/react`

- `BaseApp`
- `BaseEditor`
- `ChooseFiles`
- `FormPage`
- `IconPress`
- `LiveBase`
- `MemoryBase`
- `PopupPress`
- `Press`
- `Resource`
- `SharedView`
- `VisitedView`
- `language`
- `languageFor`
- `messageOf`
- `newId`
- `roleNames`
- `say`
- `sayCount`
- `sayHeard`
- `sayList`
- `sayWhen`
- `speak`
- `speakIn`
- `useAction`
- `useBase`
- `useResource`

### `@agent-tables/server`

- `bucketFrom`
- `claude`
- `createTables`
- `mayBeFramed`
- `openStore`
- `pagePolicy`
- `peopleOf`
- `readMaps`
- `smtpMail`

### `edit`

- `addBaseline`
- `addComment`
- `addDashboard`
- `addField`
- `addForm`
- `addFromTemplate`
- `addRecords`
- `addTable`
- `addTemplate`
- `addView`
- `addWorkflow`
- `changeComment`
- `changeDashboard`
- `changeField`
- `changeForm`
- `changeTable`
- `changeTemplate`
- `changeView`
- `changeWorkflow`
- `deleteBaseline`
- `deleteComment`
- `deleteDashboard`
- `deleteField`
- `deleteForm`
- `deleteRecords`
- `deleteTable`
- `deleteTemplate`
- `deleteView`
- `deleteWorkflow`
- `duplicateField`
- `duplicateRecords`
- `duplicateTable`
- `duplicateView`
- `mergeRecords`
- `moveInTime`
- `moveRecords`
- `reactToComment`
- `setAccess`
- `setApp`
- `setCommentDone`
- `setTimeZone`
- `setValues`
- `stopSync`
- `upsertRecords`

### `formula`

- `ABS`
- `ADDDAYS`
- `AND`
- `ARRAYCOMPACT`
- `ARRAYFLATTEN`
- `ARRAYJOIN`
- `ARRAYSLICE`
- `ARRAYUNIQUE`
- `AVERAGE`
- `BLANK`
- `CEILING`
- `CONCATENATE`
- `CONTAINS`
- `COUNT`
- `COUNTA`
- `COUNTALL`
- `CREATED_TIME`
- `DATEADD`
- `DATESTR`
- `DATETIME_DIFF`
- `DATETIME_FORMAT`
- `DATETIME_PARSE`
- `DAY`
- `DAYS`
- `DISTANCE`
- `ENCODE_URL_COMPONENT`
- `ERROR`
- `EVEN`
- `EXP`
- `FALSE`
- `FIND`
- `FLOOR`
- `FROMNOW`
- `HOUR`
- `IF`
- `INT`
- `ISERROR`
- `IS_AFTER`
- `IS_BEFORE`
- `IS_SAME`
- `LATITUDE`
- `LEFT`
- `LEN`
- `LOG`
- `LONGITUDE`
- `LOWER`
- `MAX`
- `MID`
- `MIN`
- `MINUTE`
- `MOD`
- `MONTH`
- `NOT`
- `NOW`
- `ODD`
- `OR`
- `POWER`
- `RECORD_ID`
- `REGEX_EXTRACT`
- `REGEX_MATCH`
- `REGEX_REPLACE`
- `REPLACE`
- `REPT`
- `RIGHT`
- `ROUND`
- `ROUNDDOWN`
- `ROUNDUP`
- `SEARCH`
- `SECOND`
- `SET_TIMEZONE`
- `SQRT`
- `SUBSTITUTE`
- `SUM`
- `SWITCH`
- `T`
- `TIMESTR`
- `TODAY`
- `TONOW`
- `TRIM`
- `TRUE`
- `UPPER`
- `VALUE`
- `WEEKDAY`
- `WEEKNUM`
- `WORKDAY`
- `WORKDAY_DIFF`
- `XOR`
- `YEAR`

## Commands

What you can run in a terminal.

- `pnpm build`
- `pnpm dev`
- `pnpm start`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `read_base`
