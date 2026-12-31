---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 2e0f8241807f9cfa -->

# Office: everything it offers

Version 0.4.0: 14 tools, 39 endpoints, 753 functions, 16 commands, 1 panel. [About Office](/sdks/office)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-office-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `office_`.

| | |
| --- | --- |
| `create` | Make a spreadsheet or deck or document or folder. |
| `decide` | Approve a request, or choose numbers in a review. |
| `delete` | Move to the bin for 30 days. |
| `download` | Get a link to the Office file, a PDF, a picture, a CSV, a TSV, an ODS, XLS or XLSB copy of a spreadsheet, or a DOC, ODT, RTF or HTML copy of a document. |
| `edit` | Apply edits together, or none of them. |
| `fetch` | Read a file, part of one, or a folder. |
| `merge` | Merge a draft, or list its conflicts. |
| `open` | Show a file beside the conversation. |
| `restore` | Go back to an old version, or bring something back from the bin. |
| `search` | Find places across everything you may see. |
| `session` | Follow or control a presentation that this person shares, and share what is selected. |
| `share` | Give, change or remove access, or move to another workspace. |
| `undo` | Take back a change, or everything one request did. |
| `upload` | Get an address to send a file to. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `ALL /access/*`
- `ALL /mcp`
- `ALL /v1/*`
- `DELETE /v1/sharing/:id`
- `GET /.well-known/*`
- `GET /downloads/:id/password`
- `GET /health`
- `GET /organisation/back`
- `GET /organisation/delete`
- `GET /organisation/move`
- `GET /uploads/:id/password`
- `GET /v1/access/:id`
- `GET /v1/approvals/:id`
- `GET /v1/connecting`
- `GET /v1/description`
- `GET /v1/downloads/:id`
- `GET /v1/files/:id/snapshot`
- `GET /v1/me`
- `GET /v1/organisation`
- `GET /v1/ownerless`
- `GET /v1/people`
- `GET /v1/places`
- `GET /v1/sharing/:id`
- `GET /v1/sources/:id`
- `POST /downloads/:id/password`
- `POST /organisation/back`
- `POST /organisation/delete`
- `POST /organisation/move`
- `POST /organisation/move/cancel`
- `POST /uploads/:id/password`
- `POST /v1/downloads/:id/password`
- `POST /v1/organisation/delete`
- `POST /v1/ownerless/:id`
- `POST /v1/places`
- `POST /v1/sharing/:id`
- `POST /v1/ticket`
- `POST /v1/uploads/:id/password`
- `POST /v1/workspaces`
- `PUT /v1/uploads/:id`

## Functions

What the packages export.

### `@office/core`

- `LocalCopy`
- `LocalSession`
- `OldNumbers`
- `OpenArtifact`
- `actionClient`
- `atLeast`
- `atOnce`
- `clash`
- `counting`
- `defineEdit`
- `defineEditLike`
- `defineInverse`
- `defineStates`
- `defineType`
- `digits15`
- `each`
- `editThrough`
- `exponent`
- `fileKindForName`
- `forms`
- `frozen`
- `givenId`
- `giving`
- `idIn`
- `inverseThrough`
- `isPreview`
- `isRefusal`
- `keptIn`
- `lastingId`
- `lastingNumber`
- `lastingText`
- `likeness`
- `listOf`
- `logarithm`
- `logarithm10`
- `longestRun`
- `mayChangeWordsOf`
- `namesInShort`
- `needsPerson`
- `neverHappens`
- `neverOver`
- `nonEmpty`
- `olderShape`
- `openingArtifact`
- `pairLines`
- `partsOf`
- `personOnly`
- `placeFrom`
- `placeOf`
- `placesIn`
- `power`
- `previewOf`
- `previewsIn`
- `reads`
- `record`
- `refuse`
- `same`
- `sessionFor`
- `some`
- `someAtOnce`
- `someOf`
- `standing`
- `startedLater`
- `taking`
- `told`
- `trusted`
- `undoWith`
- `word`
- `wordChanges`
- `wordingOfBoth`
- `writes`

### `@office/deck`

- `Deck`
- `cameBack`
- `changeFor`
- `changed`
- `copy`
- `deckPages`
- `differences`
- `emptyDeck`
- `findPlace`
- `fitsNoMore`
- `guarded`
- `layoutsOf`
- `leftAsItWas`
- `links`
- `linksShown`
- `markOf`
- `moviePlan`
- `notesOf`
- `openSnapshot`
- `pages`
- `passwordEncryption`
- `placeAt`
- `placeOf`
- `read`
- `readDeck`
- `readOffice`
- `saveSnapshot`
- `searchEntries`
- `seenSlide`
- `shapeOn`
- `shapesOn`
- `shownAt`
- `signedBy`
- `snapshotFor`
- `textFits`
- `timelineOf`
- `valueAt`
- `withoutNumbers`
- `withoutSource`
- `writeDeck`
- `writeOffice`

### `@office/deck/editor`

- `DeckEditor`
- `PresentationSession`

### `@office/doc`

- `Doc`
- `cameBack`
- `changeFor`
- `changed`
- `chartsRead`
- `chartsWritten`
- `compareDocuments`
- `convertDocument`
- `copy`
- `countsPages`
- `differences`
- `documentPages`
- `emptyDocument`
- `fitsNoMore`
- `guarded`
- `halvesOf`
- `layOutInSteps`
- `leftUnmarked`
- `links`
- `linksShown`
- `markOf`
- `mergeProblem`
- `openSnapshot`
- `overWhatIsThere`
- `pages`
- `passwordEncryption`
- `placeOf`
- `read`
- `readDocument`
- `readOffice`
- `recipientCopies`
- `saveSnapshot`
- `searchEntries`
- `seenPage`
- `shownAt`
- `signedBy`
- `snapshotFor`
- `trackComparison`
- `unmarkedNotes`
- `valueAt`
- `withoutNumbers`
- `wordChanges`
- `writeDocument`
- `writeOffice`

### `@office/doc/editor`

- `DocumentEditor`

### `@office/draw`

- `ChartShelf`
- `FontBook`
- `KnownPictures`
- `Margin`
- `NumberFormats`
- `OfficeFactory`
- `OfficeSession`
- `OpenedPicture`
- `PagePainter`
- `ParagraphCache`
- `ShownPictures`
- `addedChart`
- `advanceAt`
- `applyChartStep`
- `arcFrom`
- `asGroup`
- `asTheyStand`
- `base64`
- `besideChart`
- `besideIds`
- `besideName`
- `calendarOf`
- `canDraw`
- `caretAt`
- `cellsIn`
- `centred`
- `changeBetween`
- `changeMargin`
- `chartAround`
- `chartChoice`
- `chartFiles`
- `chartFromCells`
- `chartFromTable`
- `chartGraphic`
- `chartInputs`
- `chartNumbers`
- `chartOnCells`
- `chartPartKind`
- `chartReplies`
- `chartReply`
- `chartSays`
- `chartSigners`
- `chartStepTouches`
- `chartTargetAt`
- `chartsIn`
- `citedLater`
- `compareText`
- `copiedChart`
- `cosine`
- `coveredOf`
- `dashLengths`
- `dataBlockOf`
- `deckChartReplies`
- `decorations`
- `degreesTo`
- `diagramColours`
- `diagramData`
- `diagramDrawing`
- `diagramHierarchy`
- `diagramLayout`
- `diagramLayoutId`
- `diagramStyle`
- `digitWidth`
- `distributionOf`
- `drawChart`
- `drawLine`
- `drawPlainShape`
- `drawText`
- `drawnLine`
- `eachCitedAgain`
- `effectNotes`
- `endedLinks`
- `errorRanges`
- `faultsIn`
- `fontsAsNeeded`
- `foreignFile`
- `formatNumber`
- `foundWords`
- `fromBase64`
- `geometryIn`
- `hasRoundedInput`
- `holdsDerived`
- `inShort`
- `intoGroup`
- `isAskedFor`
- `isDateFormat`
- `isEmptyPicture`
- `isHiddenObject`
- `isInsideSign`
- `isLocked`
- `isNotForAll`
- `isNothing`
- `isStock`
- `isStyleRelation`
- `keptAround`
- `layoutText`
- `linearPaint`
- `linkFrom`
- `linkStatus`
- `linkedTable`
- `linkedWords`
- `linksAt`
- `linksThere`
- `loadFonts`
- `lockedCopy`
- `lower`
- `lying`
- `marginTouches`
- `matrixOf`
- `mayOpen`
- `mediaIn`
- `mekko`
- `movedLinks`
- `movieFile`
- `nameForAll`
- `nameOf`
- `naturalSize`
- `newLink`
- `noPlace`
- `numberColumns`
- `oldPictureLook`
- `oldPictures`
- `openAnyPicture`
- `openChart`
- `openChartOnSheet`
- `openNewerText`
- `openToDraw`
- `openedPictures`
- `orderedDiagram`
- `outOfGroup`
- `pageAsSvg`
- `pagePicture`
- `partOf`
- `passwordEncryption`
- `patternFill`
- `pictureKind`
- `pictureLook`
- `pictureNotes`
- `pictureSize`
- `pictureToolsWith`
- `placeAt`
- `placeItems`
- `placedIn`
- `plainParagraph`
- `plainTheme`
- `planOf`
- `presetShape`
- `proper`
- `radialPaint`
- `rankedCategories`
- `readAround`
- `readBlock`
- `readFormat`
- `readLineForm`
- `readPlacement`
- `readsTheSame`
- `rectangle`
- `revisedDiagram`
- `sameText`
- `saveChart`
- `saysTheSame`
- `scaleToFit`
- `seededNumbers`
- `selectionFrames`
- `shadeOf`
- `shadowBehind`
- `shapeGeometry`
- `shapePath`
- `shelfContext`
- `shownSeries`
- `showsPictureOrHides`
- `signAround`
- `signedNote`
- `sine`
- `sourceCheck`
- `sourceDimensions`
- `sourceInWords`
- `standInFor`
- `staysProtected`
- `storedChart`
- `strokeOf`
- `styleChange`
- `takesPassword`
- `tangent`
- `timeline`
- `transformIn`
- `turned`
- `turnedPoint`
- `typedFromOld`
- `unlocked`
- `updatedLinks`
- `uploadedPicture`
- `upper`
- `upright`
- `uprightWords`
- `validBins`
- `whereItShows`
- `whyNotChartStep`
- `withCells`
- `withHeads`
- `withOpacity`
- `withWorkbookPointer`
- `withoutLost`
- `withoutMetadata`
- `withoutNote`
- `withoutWorkbookPointer`
- `wordFixes`
- `workbookPointerOf`

### `@office/draw/editor`

- `Amount`
- `BarGap`
- `ChartGrid`
- `ChartPanel`
- `Choice`
- `ChooseFiles`
- `Chosen`
- `Colours`
- `Drafts`
- `DropFiles`
- `Empty`
- `Entry`
- `Followers`
- `Icon`
- `IconPress`
- `Labelled`
- `LastDraft`
- `Lifetime`
- `LinkCard`
- `LinkStates`
- `Menu`
- `MenuAt`
- `MenuItems`
- `NamesShown`
- `OfflineWord`
- `OtherCarets`
- `Over`
- `PageFonts`
- `Panel`
- `Part`
- `Press`
- `Question`
- `QuestionRoom`
- `Said`
- `SheetPreview`
- `Tick`
- `WaysToPaste`
- `Writer`
- `WritingBox`
- `WritingField`
- `WritingPointer`
- `Written`
- `addSeries`
- `addressOfCopied`
- `asQuestion`
- `atOnce`
- `audienceWindow`
- `besideNumber`
- `besideWords`
- `bringIntoView`
- `chartFacts`
- `chartInkFor`
- `copiedCellsIn`
- `covered`
- `dataOfGrid`
- `fillField`
- `firstNumbersOf`
- `fits`
- `followed`
- `frameIn`
- `fullScreen`
- `goFrom`
- `goRound`
- `gridOfChart`
- `holdsPlace`
- `inFileOrder`
- `inOrder`
- `isApple`
- `isOffline`
- `isOurCopy`
- `isUnfinished`
- `leavesMenu`
- `letterAfter`
- `letterAt`
- `letterBefore`
- `meaningOf`
- `mediaPlayer`
- `motionAllowed`
- `moveAmong`
- `moveInGrid`
- `moveSeries`
- `movieFrames`
- `narration`
- `nextMark`
- `nothingChosen`
- `nothingHasKeys`
- `numberIn`
- `onPage`
- `oncePerFrame`
- `openAt`
- `openLink`
- `openPicture`
- `overLinkSays`
- `paintMark`
- `pastedInto`
- `pictureOfCells`
- `plainMessage`
- `pngRendition`
- `pointIn`
- `printPictures`
- `putOnClipboard`
- `readCell`
- `readClipboard`
- `readField`
- `remember`
- `rememberCopy`
- `rememberInTab`
- `removeSeries`
- `rested`
- `samePlace`
- `sameSpot`
- `saveFile`
- `savedOffset`
- `scrollTo`
- `scrolledTo`
- `setAxis`
- `setChartData`
- `setChartStyle`
- `setChartText`
- `setFinanceParts`
- `setSeries`
- `shifted`
- `shownInk`
- `sizeTo`
- `slideTransition`
- `slowly`
- `sourceOf`
- `spanOfCopied`
- `stepFrom`
- `stillThere`
- `stretchOf`
- `surfaceOf`
- `tabPreference`
- `tableInHtml`
- `takeKeys`
- `textBetween`
- `typesText`
- `uncovered`
- `useFile`
- `usePart`
- `usePartOfFile`
- `useRead`
- `videoPoster`
- `watchSize`
- `wholeLetter`
- `withDraft`
- `withoutLastMark`
- `wordAfter`
- `wordAround`
- `wordBefore`
- `wordsAround`
- `writeField`
- `writesMovies`
- `writingElsewhere`
- `writtenIn`
- `writtenMovie`

### `@office/office-addins`

- `advanced`
- `openExcel`
- `openPowerPoint`
- `publicationData`

### `@office/ooxml`

- `AllowedNames`
- `BrokenXml`
- `LockedFile`
- `NotAnOfficeFile`
- `OfficePackage`
- `SheetRows`
- `at`
- `attribute`
- `base64`
- `bytesOfText`
- `bytesTogether`
- `canonicalXml`
- `checkPackage`
- `checkWhole`
- `child`
- `childrenOf`
- `contentsOf`
- `copyRecordIn`
- `cutOff`
- `deflated`
- `element`
- `elementEnd`
- `elementsOf`
- `escapeText`
- `escapeValue`
- `everyElement`
- `faultsInWords`
- `faultsOfFile`
- `flagAt`
- `fromBase64`
- `gainedFaults`
- `inflated`
- `inserted`
- `isCompound`
- `isElement`
- `isSigned`
- `lettersToNumber`
- `localName`
- `lockFile`
- `mapElements`
- `nameForAll`
- `namespaceOf`
- `needsPassword`
- `numberAt`
- `openDocumentFiles`
- `openDocumentNames`
- `openDocumentSpace`
- `openLocked`
- `orderOf`
- `packFiles`
- `packOpenDocument`
- `readCompound`
- `readIfWhole`
- `readTypes`
- `readXml`
- `relationsPath`
- `relativePath`
- `resolvePath`
- `shareAt`
- `shareIn`
- `sheetDataEnd`
- `sizeWhenInflated`
- `sizesIn`
- `strictUtf8`
- `tagEnd`
- `textForAll`
- `textOf`
- `textOfBytes`
- `unpackFiles`
- `webCipher`
- `withAttributes`
- `withChild`
- `withChildren`
- `withCopyRecord`
- `withWholeNumbers`
- `without`
- `withoutChoices`
- `withoutSignature`
- `withoutUnseenTitles`
- `writeCompound`
- `writeXml`
- `wrongNumber`

### `@office/pdf`

- `loadPdfium`
- `openPdf`
- `openPdfSource`
- `pageManifest`
- `pdfCopies`
- `pdfPageAt`
- `pdfRender`
- `pdfReplace`
- `pdfSearch`
- `pdfThumbnail`
- `replacementAt`
- `searchAt`

### `@office/pdf/editor`

- `PdfEditor`

### `@office/react`

- `ArtifactCard`
- `FileInChat`
- `OfficeProvider`
- `OfficeWorkspace`
- `openInChat`
- `useOffice`
- `useOfficeNow`

### `@office/server`

- `CannotBackUp`
- `CannotMove`
- `CannotOpen`
- `CannotRestore`
- `CannotStart`
- `Contract`
- `Database`
- `DoorShut`
- `Keeper`
- `Settings`
- `Versions`
- `Workbench`
- `WorkerPool`
- `addressesIn`
- `addressesOf`
- `atRelease`
- `catchUp`
- `createServer`
- `decks`
- `describeAll`
- `documents`
- `fileWorkers`
- `filesInBucket`
- `filesOnDisk`
- `finishMove`
- `forgetBefore`
- `forgetMovedIn`
- `joinedTypes`
- `keyFrom`
- `lackingIn`
- `localFolder`
- `makeBackup`
- `migrate`
- `moveIn`
- `moveOut`
- `mustBeOwn`
- `mustKeep`
- `namesIn`
- `newMoveKey`
- `onTheSpot`
- `openBucket`
- `openMovedIn`
- `outsideListIn`
- `ownList`
- `pagesToPdf`
- `pdfPages`
- `pdfReading`
- `pdfiumFile`
- `picturePainter`
- `promisesAt`
- `readLicence`
- `recordOf`
- `registryOf`
- `restoreBackup`
- `rustEngineAt`
- `scratchDatabase`
- `serve`
- `spreadsheets`
- `startLocalDatabase`
- `startLocally`
- `startServer`
- `stayHere`
- `takenOff`
- `toolsBesideUs`
- `toolsInContainer`
- `workFor`
- `writeDown`

### `@office/sheet`

- `Lines`
- `Merges`
- `SheetMetrics`
- `Workbook`
- `arrive`
- `cameBack`
- `captureFormatting`
- `cellsWritten`
- `changeFor`
- `changedPlaces`
- `chartsRead`
- `chartsWritten`
- `checksOf`
- `contentIn`
- `copyOf`
- `differencesOf`
- `emptyWorkbook`
- `guardedParts`
- `halvesOf`
- `inspectFormatting`
- `leaveAsCsv`
- `leaveAsOds`
- `leaveAsOffice`
- `leaveAsXls`
- `leaveAsXlsb`
- `linksIn`
- `markOf`
- `marks`
- `openSnapshot`
- `pagesAt`
- `panesOf`
- `passwordEncryption`
- `placeAt`
- `readKeyed`
- `readSheet`
- `readWorkbook`
- `saveSnapshot`
- `searchEntries`
- `seenSheet`
- `sheetAt`
- `sheetPages`
- `sheetWith`
- `shownAt`
- `signedBy`
- `snapshotFor`
- `tallyCells`
- `textForTyping`
- `trailOf`
- `valueAt`
- `viewInstructions`
- `wentIn`
- `whatIsLeft`
- `whyNotTyped`
- `withoutNumbers`
- `withoutSource`
- `writeWorkbook`

### `@office/sheet/editor`

- `SpreadsheetEditor`

## Commands

What you can run in a terminal.

- `backup.sh`
- `bun run start`
- `packaging/licence.mjs pair`
- `packaging/licence.mjs sign`
- `restore.sh`
- `server/backup.js`
- `server/move.js code`
- `server/move.js finish`
- `server/move.js forget`
- `server/move.js in`
- `server/move.js open`
- `server/move.js out`
- `server/move.js stay`
- `server/restore.js`
- `server/serve.js`
- `start.sh`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `open`
