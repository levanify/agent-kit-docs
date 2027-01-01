# Video

Cut, caption, and review short videos in the browser alongside agents, then export them as MP4.

[Source](https://github.com/levanify/agent-video-sdk) · [v%video%](https://github.com/levanify/agent-video-sdk/releases/tag/v%video%) · Node 26, FFmpeg, and Chromium · port 4800 · [Full reference](/reference/sdks/video)

**Use Video when** people and agents are collaborating on a short clip with titles, voiceover, and subtitles.

[Get started](https://github.com/levanify/agent-video-sdk#run-locally) · [Edit and review](https://github.com/levanify/agent-video-sdk#edit-and-review) · [API, limits, and servers](https://github.com/levanify/agent-video-sdk/blob/main/docs/api.md)

## Typical agent workflow

1. Call `create_video`, or `open_video` for an existing project.
2. Use `import_media` for small clips (upload larger files from your own code).
3. Apply changes with `cut_video` or `edit_video`, passing the `revision` you read.
4. Run `start_render`, then poll `render_status` until it finishes. If a response is lost, check the existing job before starting a new render.
5. Call `inspect_frame` to visually verify the output.

## Good to know

- Comments stay anchored to both their timestamp and the exact version they were written on.
- Every version is preserved and can be restored anytime.

## Limitations

- Maximum 180 seconds at 1280 × 720.
- A new version changes the database, so [stop the old one first](/project/releases#january-2027).
- One export at a time, also when several copies of the server share a [Postgres server](/integrate/data).
- The server holds a whole file in memory while it saves or reads it. Without [a bucket](/integrate/data#files), a film can have at most 200 MB.
- No live multiplayer cursors—if two people edit the same version simultaneously, the second save must reload and reapply.
