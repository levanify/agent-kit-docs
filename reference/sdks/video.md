---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 974f493d0396b561 -->

# Video: everything it offers

Version 0.5.1: 23 tools, 68 endpoints, 77 functions, 2 commands, 1 panel. [About Video](/sdks/video)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-video-sdk/blob/main/catalogue.json) names them.

## Tools for agents

Agents call these over MCP. Through Agent Kit each name begins with `video_`.

| | |
| --- | --- |
| `list_videos` | Find recent personal and shared projects by title. |
| `create_video` | Create a private sequence of titles or 3D scenes in seconds. |
| `read_video` | Read the complete cut and current revision. |
| `open_video` | Open the interactive timeline beside chat, with comments and source media. |
| `list_media` | List imported asset IDs, types and durations. |
| `import_media` | Add a small base64-encoded MP4, MP3 or WAV from a client, up to 4 MiB. |
| `add_voiceover` | Mix an imported spoken track with the existing audio. |
| `set_subtitles` | Replace subtitles with plain SRT or WebVTT text. |
| `read_subtitles` | Export current subtitles in SRT or WebVTT format. |
| `inspect_media` | Inspect a source MP4 frame before cutting. |
| `analyze_media` | Find scene changes, audio levels, pauses and suggested keep ranges over up to 180 source seconds. |
| `edit_video` | Replace only supplied tracks or title at this revision. |
| `cut_video` | Atomically insert, remove, replace, move or split shots. |
| `list_comments` | Read recent review notes with original times and revisions. |
| `comment_video` | Pin a review note to a time and revision. |
| `resolve_comment` | Resolve or reopen a review note. |
| `video_history` | List the most recent 100 revisions with people, agent names and timestamps. |
| `read_revision` | Inspect one saved timeline revision. |
| `restore_video` | Restore a saved timeline as a new revision, preserving history. |
| `render_video` | Render a short cut synchronously and return the private MP4 URL. |
| `start_render` | Queue a HyperFrames MP4 render and return immediately. |
| `render_status` | Check the current revision's export. |
| `inspect_frame` | Inspect an actual frame of the current MP4. |

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /healthz`
- `GET /v1/openapi.json`
- `GET /static/studio.css`
- `GET /static/studio/:file`
- `GET /static/:file`
- `GET /`
- `GET /studio`
- `GET /connect`
- `GET /api/me`
- `GET /api/videos/:video/sharing`
- `POST /api/videos/:video/sharing`
- `DELETE /api/videos/:video/sharing`
- `GET /api/videos/:video/preview`
- `POST /mcp`
- `GET /v1/videos`
- `POST /v1/videos`
- `GET /v1/videos/:video`
- `GET /v1/videos/:video/open`
- `GET /v1/videos/:video/media`
- `POST /v1/videos/:video/import`
- `POST /v1/videos/:video/voiceover`
- `POST /v1/videos/:video/subtitles`
- `GET /v1/videos/:video/subtitles`
- `POST /v1/videos/:video/inspect`
- `POST /v1/videos/:video/analyze`
- `POST /v1/videos/:video/edits`
- `POST /v1/videos/:video/cuts`
- `GET /v1/videos/:video/comments`
- `POST /v1/videos/:video/comments`
- `POST /v1/videos/:video/resolve`
- `GET /v1/videos/:video/history`
- `POST /v1/videos/:video/revision`
- `POST /v1/videos/:video/restore`
- `POST /v1/videos/:video/render`
- `POST /v1/videos/:video/jobs`
- `GET /v1/videos/:video/status`
- `POST /v1/videos/:video/frame`
- `GET /v1/videos/:video/exports/:revision`
- `POST /v1/videos/:video/media`
- `GET /v1/videos/:video/source`
- `GET /v1/videos/:video/files/:file`
- `GET /api/videos`
- `POST /api/videos`
- `GET /api/videos/:video`
- `GET /api/videos/:video/open`
- `GET /api/videos/:video/media`
- `POST /api/videos/:video/import`
- `POST /api/videos/:video/voiceover`
- `POST /api/videos/:video/subtitles`
- `GET /api/videos/:video/subtitles`
- `POST /api/videos/:video/inspect`
- `POST /api/videos/:video/analyze`
- `POST /api/videos/:video/edits`
- `POST /api/videos/:video/cuts`
- `GET /api/videos/:video/comments`
- `POST /api/videos/:video/comments`
- `POST /api/videos/:video/resolve`
- `GET /api/videos/:video/history`
- `POST /api/videos/:video/revision`
- `POST /api/videos/:video/restore`
- `POST /api/videos/:video/render`
- `POST /api/videos/:video/jobs`
- `GET /api/videos/:video/status`
- `POST /api/videos/:video/frame`
- `GET /api/videos/:video/exports/:revision`
- `POST /api/videos/:video/media`
- `GET /api/videos/:video/source`
- `GET /api/videos/:video/files/:file`

## Functions

What the packages export.

### `@agent-video/sdk`

- `createClient`
- `createClient().list`
- `createClient().create`
- `createClient().read`
- `createClient().open`
- `createClient().edit`
- `createClient().cut`
- `createClient().upload`
- `createClient().media`
- `createClient().addVoiceover`
- `createClient().setSubtitles`
- `createClient().subtitles`
- `createClient().inspect`
- `createClient().analyze`
- `createClient().comments`
- `createClient().comment`
- `createClient().resolve`
- `createClient().history`
- `createClient().revision`
- `createClient().restore`
- `createClient().render`
- `createClient().startRender`
- `createClient().status`
- `createClient().frame`
- `createClient().download`
- `createClient().source`
- `createClient().importSource`
- `VideoError`

### `@agent-video/sdk/server`

- `createVideo`
- `peopleOf`

### `@agent-video/sdk/engine`

- `Refusal`
- `applyOperations`
- `changed`
- `comment`
- `cue`
- `cut`
- `duration`
- `invalid`
- `media`
- `operation`
- `overlay`
- `revision`
- `savedVersion`
- `scene`
- `soundtrack`
- `summary`
- `timeline`
- `title`
- `tracks`
- `validateCut`
- `video`
- `videoId`
- `afterCut`
- `misplaced`

### `@agent-video/sdk/effect`

- `afterCut`
- `comment`
- `cue`
- `cut`
- `media`
- `operation`
- `overlay`
- `revision`
- `savedVersion`
- `scene`
- `soundtrack`
- `summary`
- `timeline`
- `title`
- `tracks`
- `video`
- `videoId`
- `makeVideoClient`
- `VideoClient`
- `VideoRefused`
- `VideoUnreachable`
- `WrongAddress`
- `WrongArchive`

## Commands

What you can run in a terminal.

- `pnpm start`
- `pnpm demo`

## Panels

What a chat app can show beside the conversation, and what works in it.

- `open_video`
