---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: d6f16c689729a26a -->

# Whiteboard: everything it offers

Version 0.9.1: 45 tools, 97 endpoints, 347 functions, 1 command, 1 panel. [About Whiteboard](/sdks/whiteboard)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-whiteboard-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `whiteboard_`.

| | |
| --- | --- |
| `board_history` | Who changed what, newest first. |
| `bring_back_board` | Take a board out of the trash. |
| `change_folder` | Add, rename or remove a folder in which this person sorts their own boards. |
| `check_board` | Find what is wrong with how a board looks: frames that overlap, stick out of their parent or lie far from the rest, labels that do not fit or are hard to read, connectors that run through frames or lie on each other, formulas without a result, and as a hint pictures and charts without a description and sections without a title, which only their maker can put right. |
| `clear_vote` | Take a vote off the board with all its ballots and totals. |
| `close_vote` | End the open vote and get the totals. |
| `compare_versions` | What changed between two revisions of a board, in plain words. |
| `create_board` | Make an empty board. |
| `delete_private_note` | Delete a private note that you wrote, before the reveal. |
| `delete_template` | Delete a template that this person has kept. |
| `duplicate_board` | Make a new board from this one, or from an earlier version of it. |
| `edit_board` | Change a board with a batch of edits, which happens completely or not at all. |
| `export_file` | A file of the board for people: a PDF, a PowerPoint file (pptx) with shapes that can be edited, an SVG, a JPEG picture, one table as CSV with the results of its formulas, all texts as CSV (texts: a line for each, with its kind, section, tags and author), or a board file for open&#95;board&#95;file. |
| `file_board` | Star a board or put it in a folder, in the list of this person alone. |
| `import_file` | Put an Excalidraw drawing, a table, or a Word, Excel or PowerPoint file on a board, as one change that people can undo. |
| `insert_template` | Put a template on a board as one change. |
| `list_boards` | The boards this person can open, newest change first, with their stars and the folders they are in. |
| `list_comments` | The comments on a board with their replies and reactions, the oldest first: only the open ones, unless you ask for others. "on" says in words what each is on, "at" is that place for addComment, and x and y are where it is on the board now. |
| `list_edits` | Every edit that edit&#95;board takes, with what it does and an example. |
| `list_people` | Who can open a board: their IDs, names and roles, and whether they have it open now. |
| `list_templates` | Layouts to start from, such as a kanban board or a flowchart, and the ones this person has kept. |
| `list_trash` | The boards in the trash that this person owns, newest first. bring&#95;back&#95;board takes one out. |
| `list_versions` | The named versions of a board, newest first, and the revision it is at now. |
| `look_at_board` | See the board as people see it: a PNG picture of all of it, of one region or of some frames with what is around them. |
| `name_version` | Name a moment of the board so that people find it again, such as before a large change. |
| `open_board_file` | Make a new board from a board file. |
| `plan_layout` | Where a layoutFrames edit would put frames, without changing the board: their new places on the board, the swimlanes that would get larger, the names that would come above groups and the connectors that would change. |
| `read_board` | What is on a board, as data: frames, connectors and comments with their IDs and places on the board. |
| `read_meeting` | The shared timer, the vote and the private notes on a board. |
| `read_object` | Read a shared board frame or connector by stable ID. |
| `read_picture` | The original file of a picture on the board, in base64 as "data", with its size in dots, its description and the part that shows if it is cropped. |
| `remove_hidden_part` | Take the part that a crop hides off the board, as one change that can be undone. |
| `rename_board` | Give the board another name. |
| `restore_version` | Put the frames and connectors back as they were at an earlier revision. |
| `reveal_private_notes` | Put all private notes on the board, where everybody can read them, and end the private notes. |
| `save_template` | Keep frames of a board, with all that is in them and the connectors on them, to use again on any board. |
| `set_timer` | Start, pause, resume or stop the timer that everybody on the board sees. |
| `show_place` | Ask everybody who has the board open to look at some frames or a region, such as what you have just made. |
| `show_reaction` | Let an emoji float up at a place on the board, with your name beside it. |
| `start_private_notes` | From now on each person writes new notes for themselves alone. |
| `start_vote` | Let people vote with dots on some frames. |
| `trash_board` | Put a board in the trash. |
| `undo_change` | Take back one change that this person or their agents made. |
| `upload_picture` | Keep a PNG, JPEG, GIF or BMP picture of at most 2 MB for 15 minutes. |
| `write_private_note` | Write a note for your person that nobody else can read before the reveal, while private notes are on. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `ALL /mcp`
- `DELETE /api/boards/:id`
- `DELETE /api/boards/:id/private-note/:note`
- `DELETE /api/boards/:id/sharing`
- `DELETE /api/boards/:id/vote/:vote`
- `DELETE /api/folders/:id`
- `DELETE /api/templates/:id`
- `DELETE /api/trash/:id`
- `GET /api/boards`
- `GET /api/boards/:id`
- `GET /api/boards/:id/history`
- `GET /api/boards/:id/live`
- `GET /api/boards/:id/preview.svg`
- `GET /api/boards/:id/seen-comments`
- `GET /api/boards/:id/sharing`
- `GET /api/boards/:id/versions`
- `GET /api/boards/:id/versions/:revision`
- `GET /api/connecting`
- `GET /api/me`
- `GET /api/search`
- `GET /api/templates`
- `GET /api/templates/:id`
- `GET /fonts/:file`
- `GET /healthz`
- `GET /v1/boards`
- `GET /v1/boards/:board`
- `GET /v1/boards/:board/check`
- `GET /v1/boards/:board/comments`
- `GET /v1/boards/:board/differences`
- `GET /v1/boards/:board/frames/:frame/picture`
- `GET /v1/boards/:board/history`
- `GET /v1/boards/:board/meeting`
- `GET /v1/boards/:board/objects/:object`
- `GET /v1/boards/:board/people`
- `GET /v1/boards/:board/picture`
- `GET /v1/boards/:board/svg`
- `GET /v1/boards/:board/versions`
- `GET /v1/edits`
- `GET /v1/openapi.json`
- `GET /v1/templates`
- `GET /v1/trash`
- `PATCH /api/boards/:id`
- `PATCH /api/folders/:id`
- `POST /api/board-files`
- `POST /api/boards`
- `POST /api/boards/:id/ballot`
- `POST /api/boards/:id/bring-back`
- `POST /api/boards/:id/changes`
- `POST /api/boards/:id/duplicate`
- `POST /api/boards/:id/file`
- `POST /api/boards/:id/gather`
- `POST /api/boards/:id/here`
- `POST /api/boards/:id/private-note`
- `POST /api/boards/:id/react`
- `POST /api/boards/:id/restore`
- `POST /api/boards/:id/round`
- `POST /api/boards/:id/round/:round/reveal`
- `POST /api/boards/:id/sharing`
- `POST /api/boards/:id/timer`
- `POST /api/boards/:id/undo`
- `POST /api/boards/:id/vote`
- `POST /api/boards/:id/vote/:vote/close`
- `POST /api/folders`
- `POST /api/templates`
- `POST /v1/board-files`
- `POST /v1/boards`
- `POST /v1/boards/:board/bring-back`
- `POST /v1/boards/:board/duplicate`
- `POST /v1/boards/:board/edits`
- `POST /v1/boards/:board/file`
- `POST /v1/boards/:board/filed`
- `POST /v1/boards/:board/gather`
- `POST /v1/boards/:board/hidden-parts/remove`
- `POST /v1/boards/:board/imports`
- `POST /v1/boards/:board/layout-plan`
- `POST /v1/boards/:board/private-notes`
- `POST /v1/boards/:board/private-notes/note`
- `POST /v1/boards/:board/private-notes/note/:note/delete`
- `POST /v1/boards/:board/private-notes/reveal`
- `POST /v1/boards/:board/reaction`
- `POST /v1/boards/:board/restore`
- `POST /v1/boards/:board/templates`
- `POST /v1/boards/:board/timer`
- `POST /v1/boards/:board/title`
- `POST /v1/boards/:board/trash`
- `POST /v1/boards/:board/undo`
- `POST /v1/boards/:board/versions`
- `POST /v1/boards/:board/vote`
- `POST /v1/boards/:board/vote/:vote/clear`
- `POST /v1/boards/:board/vote/:vote/close`
- `POST /v1/folders`
- `POST /v1/templates`
- `POST /v1/templates/:template/delete`
- `POST /v1/uploads`
- `PUT /api/boards/:id/filed`
- `PUT /api/boards/:id/seen-comments`
- `PUT /api/boards/:id/versions/:revision`

## Functions

What the packages export.

### `edit`

- `addBranch`
- `addCard`
- `addChart`
- `addComment`
- `addFormula`
- `addFrame`
- `addKanban`
- `addKanbanColumn`
- `addSwimlanes`
- `addTask`
- `arrangeFrames`
- `arrangeSlides`
- `bendConnector`
- `connectFrames`
- `convertFrames`
- `deleteBoardColumn`
- `deleteBoardRow`
- `deleteBranch`
- `deleteComment`
- `deleteFrame`
- `deleteFrames`
- `deleteTask`
- `describeFrame`
- `disconnectFrames`
- `dissolveFrame`
- `drawStroke`
- `duplicateFrames`
- `editComment`
- `fillBoardCells`
- `filterBoardTable`
- `fitFrame`
- `flipFrames`
- `groupFrame`
- `growFrame`
- `hideFrame`
- `importDiagram`
- `importFlow`
- `insertBoardColumn`
- `insertBoardRow`
- `insertDiagram`
- `insertFrames`
- `insertLink`
- `insertNotes`
- `insertPicture`
- `labelConnector`
- `layoutFrames`
- `linkFrame`
- `linkTasks`
- `lockFrame`
- `mergeBoardCells`
- `moveBoardColumn`
- `moveBoardRow`
- `moveBranch`
- `moveCard`
- `moveConnectors`
- `moveFrame`
- `moveKanbanColumn`
- `plotBoardTable`
- `reactToComment`
- `reactToFrame`
- `reconnectFrames`
- `renameBranch`
- `renameFrame`
- `reparentFrame`
- `replacePicture`
- `replaceText`
- `replyToComment`
- `resizeBoardRow`
- `resizeFrame`
- `resizeLane`
- `resizePicture`
- `resolveComment`
- `restyleFrames`
- `setBackground`
- `setBoardCell`
- `setBoardColumn`
- `setBoardTable`
- `setCalendar`
- `setCard`
- `setChart`
- `setFormula`
- `setFrameData`
- `setInkPoint`
- `setLink`
- `setMindMap`
- `setPicture`
- `setSlide`
- `setTask`
- `setTheme`
- `showBoardHeading`
- `sizeLane`
- `sortBoardRows`
- `stackFrame`
- `styleBoardCells`
- `styleBranch`
- `styleConnectors`
- `styleFrame`
- `tagFrames`
- `tidyKanban`
- `turnConnectors`
- `unlinkTasks`
- `unmergeBoardCells`
- `wrapFrames`
- `writeFrame`

### `engine`

- `LocalCopy`
- `NotReadable`
- `OpenArtifact`
- `Router`
- `Unread`
- `altOf`
- `among`
- `ancestry`
- `areFormulasLoaded`
- `around`
- `artworkPaint`
- `atLeast`
- `bareFormula`
- `besideAll`
- `blockAt`
- `boardSwap`
- `boards.create`
- `boards.discussions`
- `boards.duplicate`
- `boards.media`
- `boards.mindMap`
- `boards.offline`
- `boards.open`
- `boards.range`
- `boards.resume`
- `boards.schedule`
- `borderOf`
- `boxAsTurned`
- `boxOf`
- `branchBox`
- `branchTree`
- `byDefault`
- `carriedRuns`
- `cellAsTyped`
- `cellName`
- `chartIn`
- `checkBoard`
- `coloursOf`
- `columnLetters`
- `commentSpot`
- `commentedOn`
- `commentedPlace`
- `connected`
- `connectorAt`
- `connectorMarks`
- `contentMarks`
- `contentName`
- `copyBoard`
- `cssFont`
- `dayAt`
- `deletionOf`
- `describeBoard`
- `differences`
- `discussionsOn`
- `drawnExtent`
- `eraser`
- `exactly`
- `extentOf`
- `faceBounds`
- `fieldNames`
- `filterSays`
- `find`
- `firstStyle`
- `foldedInto`
- `fontsAsNeeded`
- `formulaMarks`
- `formulaProblem`
- `formulaSize`
- `formulasOf`
- `frameExtras`
- `frameInWorld`
- `framesOf`
- `freshIds`
- `groupExtent`
- `groupOf`
- `groupPicture`
- `headingOf`
- `hiddenRows`
- `holdsCells`
- `ifReads`
- `inReadingOrder`
- `inserting`
- `isConvertible`
- `isCovered`
- `isDeep`
- `isRefusal`
- `isScattered`
- `isSingle`
- `isTurned`
- `isUpTo`
- `joined`
- `joinedRuns`
- `jsonSchema`
- `kanbanOf`
- `labelMarks`
- `labelPlace`
- `labelRoom`
- `labelsOf`
- `lackingSays`
- `lanesSized`
- `linkSize`
- `linkWords`
- `liveEmbed`
- `loadFonts`
- `loadFormulas`
- `lookOf`
- `loosely`
- `loosened`
- `madeFirst`
- `mapDiagram`
- `mapNodes`
- `mentionsIn`
- `mergedBlocks`
- `mermaidFault`
- `mermaidLeftOut`
- `mirror`
- `mondayOf`
- `movedOn`
- `movedPath`
- `mustBe`
- `named`
- `nextSlide`
- `notFitting`
- `noteLetters`
- `officeContents`
- `oneBy`
- `onlyFrames`
- `opened`
- `orElse`
- `outlined`
- `pagesOf`
- `paletteOf`
- `partsOf`
- `patternColour`
- `pdf`
- `pdfOn`
- `pictureSize`
- `placeForLabel`
- `placeIndex`
- `placeOn`
- `planLayout`
- `pointAlong`
- `pptx`
- `pptxOn`
- `preview`
- `problemsInFull`
- `problemsOf`
- `reachOf`
- `reactionPills`
- `readAs`
- `readBoardFile`
- `readExcalidraw`
- `readOffice`
- `readOfficeBy`
- `readTable`
- `recognise`
- `refuse`
- `relocated`
- `revealNotes`
- `revised`
- `routeEach`
- `routes`
- `saveBoardFile`
- `scaleFor`
- `scaledInk`
- `scene`
- `scheduleLayout`
- `seenTable`
- `segments`
- `semanticLabels`
- `seriesOf`
- `shapeIn`
- `shapeMarks`
- `sheetsOf`
- `shiftCells`
- `shownFile`
- `shownPart`
- `shownTable`
- `slicesOf`
- `slidesOf`
- `spatialIndex`
- `stacks`
- `stepBack`
- `stepOn`
- `tableCsv`
- `tableSize`
- `tagsOf`
- `tally`
- `textsCsv`
- `themeProblem`
- `titleHeight`
- `topFrames`
- `triedFormula`
- `turnedInto`
- `usedLetters`
- `usualLook`
- `vector`
- `vectorOn`
- `viewOf`
- `viewport`
- `viewportAt`
- `webAddress`
- `withBranch`
- `withWholeCells`
- `withoutResult`
- `wordsOf`
- `wordsOn`
- `wordsOnLine`
- `workIn`
- `wrongBallot`

### `react`

- `BoardEditor`
- `ChooseFiles`
- `Icon`
- `IconPress`
- `Keep`
- `LiveBoard`
- `MemoryBoard`
- `Press`
- `StillBoard`
- `Together`
- `alsoSpeak`
- `boardCopies`
- `boardPicture`
- `dated`
- `forgetCopies`
- `forgetWaitingChanges`
- `keepsFocusOnPage`
- `language`
- `languageOf`
- `lateInWords`
- `loadBoardFonts`
- `nameIn`
- `perLanguage`
- `phrase`
- `phraseWith`
- `reasonOf`
- `sendLateChanges`
- `speak`
- `useLanguage`
- `useRead`
- `waitingChanges`

### `server`

- `createWhiteboard`
- `peopleOf`

## Commands

What you can run in a terminal.

- `pnpm start`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `read_board`
