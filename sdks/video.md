# Video

Cut, caption and comment on short videos in the browser, together with agents, and export them as MP4.

[Source](https://github.com/levanify/agent-video-sdk) · [v%video%](https://github.com/levanify/agent-video-sdk/releases/tag/v%video%) · Node 26, FFmpeg and Chromium · port 4800 · [everything it offers](/reference/sdks/video)

**Use it when** you want a short film with titles, a voice and subtitles, and several people or agents work on it.

[Start it](https://github.com/levanify/agent-video-sdk#run-locally) · [Edit and review](https://github.com/levanify/agent-video-sdk#edit-and-review) · [API, limits and servers](https://github.com/levanify/agent-video-sdk/blob/main/docs/api.md)

## How an agent works with it

1. `create_video`, or `open_video` for one that exists.
2. `import_media` for small files. Your own code uploads large ones.
3. `cut_video` or `edit_video`, with the `revision` that it read.
4. `start_render`, then `render_status` until it is done. If the answer was lost, look at the job before starting another.
5. `inspect_frame` to see how it looks.

## Good to know

- Comments stay at their moment of the film, and at the version they were about.
- Every version is kept, and can be brought back.

## Limits

- At most 180 seconds, 1280 × 720.
- One server, and one export at a time.
- People do not see each other's cursor. If two change the same version, the second one does it again.
