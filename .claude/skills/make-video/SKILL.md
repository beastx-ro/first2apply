---
name: make-video
description: Make a short marketing video for First 2 Apply and put it in Buffer as a draft. Covers the script, rendering with Remotion in apps/videos, checking the result, and the Buffer drafts. Use when asked to make, render, change or schedule a marketing video, or to run the weekly content loop. Optional argument - a video id or an idea.
---

# Make a video

Turn an idea into a rendered video and Buffer drafts. Video or idea: `$ARGUMENTS`.

**Never publish or schedule a post before the user has watched the video and approved it.** Drafts are fine.

## 1. Script

- Read `marketing/README.md` (positioning and the claims table), `marketing/content-loop.md` and `marketing/video-ideas.md`.
- Every claim about the product has to fit the claims table. Made-up numbers must be an obvious joke.
- Get the user's OK on the script first, unless they already approved it.

## 2. Content file

- Add `apps/videos/src/content/<name>.ts` and list it in `src/content/index.ts`. Copy the closest existing one.
- Include post text for TikTok, Instagram and LinkedIn in `captions`.
- Text for the voice (`say`, `lines`):
  - Short sentences, one idea per line. The voice sets the pace: each line's part of the video appears when it starts.
  - Write numbers as `[14](fourteen)`: the subtitles show 14, the voice says fourteen.
  - If the voice gets a word wrong, add it to `PRONUNCIATION` in `scripts/voice.mjs`.
- Use the `Subtitles` component unless the spoken text is already on screen, like in the chart.
- If no format in `src/formats` fits, add one: a type in `src/lib/types.ts`, a component, and an entry in `src/formats/index.ts`. Keep all text inside `SAFE` from `src/lib/layout.ts`.

## 3. Render and check

From `apps/videos`:

- `pnpm preview <id>` makes `out/<id>-sheet.png` in a few seconds. Look at it. The tinted areas get covered by the apps, so there should be no text there. Check for overlaps, cut-off text and typos.
- Both commands make the voice first when the text changed. `pnpm voice <id>` makes only the voice.
- `pnpm render <id>` makes `out/<id>.mp4` and checks size, length, codec and audio.
- `pnpm typecheck` and `pnpm prettier`.

You can't hear the sound, so ask the user to check the voice and the effects.

## 4. Buffer drafts

Use the Buffer MCP tools:

1. `get_account` and `list_channels` for the ids. Don't hardcode them.
2. `upload_asset` with the file name and exact size, then send the file to the returned URL with `curl -X PUT --data-binary`.
3. One `create_post` per channel, with `saveToDraft: true` and that platform's caption:
   - Instagram needs `metadata.instagram: { type: 'reel', shouldShareToFeed: true }`.
   - TikTok: set `isBrandOrganic: true` when the video promotes f2a.
   - The voice is AI-generated, so turn on the AI label (`isAiGenerated`) where the platform has one.
   - Set `thumbnailOffset` to a moment that works as a cover.

Tell the user the drafts are ready and wait for their approval.

## 5. After approval

- Schedule at the exact time the user agreed to, not with Buffer's default queue.
- Update the status in `marketing/video-ideas.md` and add a row to the log in `marketing/content-loop.md`.
