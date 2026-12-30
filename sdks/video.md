# Video

[Release v0.2.0](https://github.com/levanify/agent-video-sdk/releases/tag/v0.2.0) · [Managed architecture](/integrate/managed)

[Agent Video](https://github.com/levanify/agent-video-sdk) provides projects, timelines, comments, source media and rendering. A revision identifies the cut the user reviewed.

## Create, edit and render

Create with a stable operation key. Use `video_read_video` for the cut itself and `video_open_video` for the project, Studio link, role, assets and comments. Check the latest revision before editing.

Start a render once, keep the job ID and poll its status. A transport timeout leaves the outcome uncertain. Check the existing job before starting another one. The worker must own its lease when committing an output. Test recovery after restart and a worker finishing after its lease expires.

## Embedded view

The versioned Studio resource opens inside compatible MCP Apps hosts. Verify playback, read-only behavior, a comment from another user and fallback to a link on a text-only client. [Managed architecture](/integrate/managed).
