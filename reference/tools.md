# Managed agent tools

This snapshot shows **107 model-visible tools** from one authorized demo session. The compact JSON input schemas total **120,732 bytes**. The count excludes private CRM tools and callbacks that are visible only to an app panel. **Bold** inputs are required.

Your list depends on the organization, live product availability, consent and role. Personal Memory needs explicit consent. The target product checks access again when called. See [managed discovery](/integrate/managed) and [release versions](/project/releases).

Run `pnpm docs:tools` in a running demo checkout with the docs repository beside it to regenerate this snapshot. The command reads tool definitions and does not change the current grant.

## Agent Kit

3 tools · 421 input schema bytes · [About Agent Kit](/integrate/managed)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `kit_home` | Show recent work or find a Kanban project, Office file, site, table base, whiteboard or video by name. | query |
| `kit_reference` | Create an opaque internal link using a qualified read tool and its exact locator fields. | **tool**, **locator** |
| `kit_resolve` | Open an internal link as the current viewer. | **reference** |

## Office

14 tools · 29,044 input schema bytes · [About Office](/sdks/office)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `office_search` | Find places across everything you may see. | query, where, type, after, limit, seen |
| `office_fetch` | Read a file, part of one, or a folder. | **id**, what, place, places, filterView, duplicates, split, find, only, draft, revision, since, comparedWith, categories, after, limit, seen |
| `office_download` | Get a link to the Office file, a PDF, a picture, a CSV, a TSV, an ODS, XLS or XLSB copy of a spreadsheet, or a DOC, ODT, RTF or HTML copy of a document. | delimited, **id**, mergeJob, slides, **format**, place, width, numbersOnly, toRefresh, revision, draft, after, limit, seen |
| `office_open` | Show a file beside the conversation. | **id**, place, draft, seen |
| `office_upload` | Get an address to send a file to. | **name**, **size**, in, seen |
| `office_create` | Make a spreadsheet or deck or document or folder. | delimited, **type**, **title**, in, from, comparedWith, cameFrom, asNew, **changeId**, seen |
| `office_edit` | Apply edits together, or none of them. | **id**, draft, **baseRevision**, exactRevision, reliedOn, **edits**, **seen** |
| `office_undo` | Take back a change, or everything one request did. | **of**, seen |
| `office_restore` | Go back to an old version, or bring something back from the bin. | **id**, revision, **baseRevision**, seen |
| `office_merge` | Merge a draft, or list its conflicts. | **id**, **draft**, review, **baseRevision**, close, seen |
| `office_share` | Give, change or remove access, or move to another workspace. | **id**, **change**, seen |
| `office_delete` | Move to the bin for 30 days. | **id**, seen |
| `office_decide` | Approve a request, or choose numbers in a review. | **id**, **decisions**, seen |
| `office_session` | Inspect or control a live deck presentation explicitly shared by this user, or share a live slide selection or Share a live document selection or fold headings in a private view with document.collapse or Share a live spreadsheet selection or save private views with spreadsheet.filterView. | **id**, seen, **command** |

## Sites

12 tools · 9,815 input schema bytes · [About Sites](/sdks/sites)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `sites_get_guide` | How to build a site here. | topic |
| `sites_list_sites` | The sites shared with this connection's person, most recently changed first, with their addresses, versions and who changed them last. | query |
| `sites_get_site` | Everything about one site except file contents: files, collections and who may do what, sources and their last result, recent versions, addresses. | **site** |
| `sites_create_site` | Make a new site from files, from a starter, or from a starter with your files on top. | **name**, files, starter |
| `sites_get_upload_link` | A one-use link to send a whole folder from your shell, so the files do not pass through you. | **site**, **base_version**, mode, **message** |
| `sites_get_download_link` | A short-lived link to a site as a .tar.gz, to work on it in your shell, back it up or move it to another server. | **site**, version, include_data |
| `sites_read_files` | Read or search the files of a site. | **site**, version, paths, search, offset, limit |
| `sites_edit_files` | Change files of a site and save the result as a new draft version. | **site**, **base_version**, **message**, **changes** |
| `sites_query_data` | Read documents from one collection of a site, filtered, sorted and in pages. | **site**, **collection**, where, order_by, direction, limit, cursor |
| `sites_write_data` | Create, update, replace, upsert or delete documents in a site's collections. | **site**, **writes** |
| `sites_refresh_source` | Fetch one of the site's sources now instead of waiting for its schedule, and store the result in its collection, replacing what the last fetch stored. | **site**, **source** |
| `sites_preview_site` | Show the person a working preview of a site right here in the chat, drafts included. | **site**, version, page |

## Tables

18 tools · 23,254 input schema bytes · [About Tables](/sdks/tables)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `tables_list_bases` | The bases this person can open, newest change first. | text |
| `tables_create_base` | Make an empty base. | **title** |
| `tables_read_base` | The tables with their fields and views, and the forms, pages (as "dashboards") and workflows. | **base** |
| `tables_read_record` | Open a single visible record by stable table and record IDs. | **base**, **table**, **record** |
| `tables_edit_outcome` | Check the outcome of your operationKey before retrying a lost edit_base reply. | **base**, **operationKey** |
| `tables_read_records` | Records of a table, found by view, filter, search or ID. | **base**, **table**, view, filter, search, sorts, ids, fields, after, limit |
| `tables_summarize_records` | Count records or take the sum, average, min or max of a field, whole or split by another field. | **base**, **table**, view, filter, search, by, measure |
| `tables_list_edits` | What edit_base can do, each with an example. | names |
| `tables_list_functions` | The functions a formula field can use, each with an example and what it gives. |  |
| `tables_edit_base` | Make a batch of edits, completely or not at all. | **base**, **revision**, **edits**, **says**, changeId, operationKey |
| `tables_import_csv` | Make a table from CSV text with headings in the first line. | **base**, **name**, **csv**, changeId |
| `tables_export_csv` | A table as CSV text, whole or as one view shows it. | **base**, **table**, view |
| `tables_add_file` | Add a file to a files field of a record, after the files it has. | **base**, **table**, **record**, **field**, **name**, **content**, changeId |
| `tables_read_file` | The content of a file that read_records shows: as text if it is text, else as base64. | **base**, **file** |
| `tables_undo_change` | Take back one change of this person or their agents. | **base**, **change**, changeId |
| `tables_base_history` | Who changed what, newest first. | **base**, before |
| `tables_record_history` | Who changed which field of one record, from what to what, newest first. | **base**, **table**, **record**, before, limit |
| `tables_find_duplicates` | Groups of records with the same values in all of the fields you name. | **base**, **table**, view, filter, search, **fields**, loose, after, limit |

## Whiteboard

16 tools · 9,544 input schema bytes · [About Whiteboard](/sdks/whiteboard)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `whiteboard_list_boards` | The boards this person can open, newest change first, with their stars and the folders they are in. | text, folder, starred, after |
| `whiteboard_create_board` | Make an empty board. | **title** |
| `whiteboard_read_object` | Read a shared board frame or connector by stable ID. | **board**, **object** |
| `whiteboard_read_board` | What is on a board, as data: frames, connectors and comments with their IDs and places on the board. | **board**, region, ids, text, tag, after, version |
| `whiteboard_list_comments` | The comments on a board with their replies and reactions, the oldest first: only the open ones, unless you ask for others. | **board**, which |
| `whiteboard_list_edits` | Every edit that edit_board takes, with what it does and an example. | names |
| `whiteboard_edit_board` | Change a board with a batch of edits, which happens completely or not at all. | **board**, **revision**, **edits**, **says**, changeId |
| `whiteboard_undo_change` | Take back one change that this person or their agents made. | **board**, **change**, changeId |
| `whiteboard_board_history` | Who changed what, newest first. | **board**, before, author |
| `whiteboard_list_versions` | The named versions of a board, newest first, and the revision it is at now. | **board** |
| `whiteboard_compare_versions` | What changed between two revisions of a board, in plain words. | **board**, **from**, to |
| `whiteboard_look_at_board` | See the board as people see it: a PNG picture of all of it, of one region or of some frames with what is around them. | **board**, region, ids, size, version |
| `whiteboard_check_board` | Find what is wrong with how a board looks: frames that overlap, stick out of their parent or lie far from the rest, labels that do not fit or are hard to read, connectors that run through frames or lie on each other, formulas without a result, and as a hint pictures and charts without a description and sections without a title, which only their maker can put right. | **board**, region, ids |
| `whiteboard_plan_layout` | Where a layoutFrames edit would put frames, without changing the board: their new places on the board, the swimlanes that would get larger, the names that would come above groups and the connectors that would change. | **board**, **ids**, **layout**, by, direction, columns, gap, hold, into |
| `whiteboard_read_picture` | The original file of a picture on the board, in base64 as "data", with its size in dots, its description and the part that shows if it is cropped. | **board**, **frame** |
| `whiteboard_upload_picture` | Keep a PNG, JPEG, GIF or BMP picture of at most 2 MB for 15 minutes. | **data** |

## Brain

7 tools · 9,379 input schema bytes · [About Brain](/sdks/brain)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `brain_search` | Find what the team knows: claims with their sources, matching passages of the original emails, meetings and documents, and the people, companies and projects involved. | brain, query, all, page, history, limit, kind, file, by, order, from, metadata, effectiveOn, subject, threadOf, to, cc, attachment, metadataOnly, snapshot, person, after, before, about, within, internal |
| `brain_entities` | What this brain knows by name: the kinds of thing it keeps apart and what each means, and the people, companies, projects, topics and others of each kind, with their other names, in how many documents they are and when last. | brain, type, words, page |
| `brain_open` | Use id for one record, or ids for up to four distinct source IDs. | brain, ids, id, around |
| `brain_related` | Walk the graph. | brain, **from**, to, hops |
| `brain_feed` | Give the brain originals to keep: emails, meeting notes or transcripts, documents, or a note of who met whom. | brain, items, files |
| `brain_feeding_plan` | For scheduled or requested feeding runs. | brain, check, done |
| `brain_correct` | When the user says something the brain claims is wrong or out of date. | brain, **claim**, text, wrong, why |

## Memory

3 tools · 1,235 input schema bytes · [About Memory](/sdks/memory)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `memory_recall` | Search what the user and their AI agents did and said before, on any platform. | query, id, project |
| `memory_remember` | Save one lasting fact for all of the user's AI agents: a preference, something about the user, a project decision or deadline. | **text**, kind, project, replaces |
| `memory_forget` | Stop using a remembered fact, when the user asks for that. | **id** |

## Video

23 tools · 24,952 input schema bytes · [About Video](/sdks/video)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `video_list_videos` | Find recent personal and shared projects by title. | text |
| `video_create_video` | Create a private sequence of titles or 3D scenes in seconds. | operationKey, title, subtitles, scenes, audio, overlays |
| `video_read_video` | Read the complete cut and current revision. | **video** |
| `video_open_video` | Open the interactive timeline beside chat, with comments and source media. | **video** |
| `video_list_media` | List imported asset IDs, types and durations. | **video** |
| `video_import_media` | Add a small base64-encoded MP4, MP3 or WAV from a client, up to 4 MiB. | **video**, **name**, **type**, **base64** |
| `video_add_voiceover` | Mix an imported spoken track with the existing audio. | **video**, **revision**, **asset**, **start**, trim, **seconds**, volume, fadeIn, fadeOut |
| `video_set_subtitles` | Replace subtitles with plain SRT or WebVTT text. | **video**, **revision**, **text** |
| `video_read_subtitles` | Export current subtitles in SRT or WebVTT format. | **video**, format |
| `video_inspect_media` | Inspect a source MP4 frame before cutting. | **video**, **asset**, **at** |
| `video_analyze_media` | Find scene changes, audio levels, pauses and suggested keep ranges over up to 180 source seconds. | **video**, **asset**, threshold, pause, margin, offset |
| `video_edit_video` | Replace only supplied tracks or title at this revision. | **video**, **revision**, title, subtitles, scenes, audio, overlays |
| `video_cut_video` | Atomically insert, remove, replace, move or split shots. | **video**, **revision**, **operations** |
| `video_list_comments` | Read recent review notes with original times and revisions. | **video** |
| `video_comment_video` | Pin a review note to a time and revision. | **video**, **revision**, **at**, operationKey, **body** |
| `video_resolve_comment` | Resolve or reopen a review note. | **video**, **comment**, **resolved** |
| `video_video_history` | List the most recent 100 revisions with people, agent names and timestamps. | **video** |
| `video_read_revision` | Inspect one saved timeline revision. | **video**, **revision** |
| `video_restore_video` | Restore a saved timeline as a new revision, preserving history. | **video**, **revision**, **from** |
| `video_render_video` | Render a short cut synchronously and return the private MP4 URL. | **video**, **revision** |
| `video_start_render` | Queue a HyperFrames MP4 render and return immediately. | **video**, **revision** |
| `video_render_status` | Check the current revision's export. | **video** |
| `video_inspect_frame` | Inspect an actual frame of the current MP4. | **video**, **revision**, **at** |

## Kanban

11 tools · 13,088 input schema bytes · [About Kanban](/sdks/kanban)

| Tool | Purpose | Inputs |
| --- | --- | --- |
| `kanban_projects` | Find active projects by name or key. | text, after |
| `kanban_task` | Read one task with the current project revision. | **project**, **task** |
| `kanban_workspace` | List projects, organization members and your permissions. |  |
| `kanban_members` | Find eligible assignees by name. | text, after |
| `kanban_inbox` | Latest 100 notifications for the signed-in person. | before |
| `kanban_markRead` | Mark your notifications read through an inclusive ID. | **through** |
| `kanban_project` | Read a project, ordered tasks, columns, cycles and saved views. | **project** |
| `kanban_search` | Find matching tasks across active projects or in one project. | project, filter |
| `kanban_metrics` | Count tasks, estimates, overdue and blocked work and average cycle hours. | **project**, filter |
| `kanban_history` | Read activity in revision order, after an exclusive revision. | **project**, after, limit |
| `kanban_commit` | Apply ordered edits atomically. | **project**, **expectedRevision**, **requestId**, **edits** |
