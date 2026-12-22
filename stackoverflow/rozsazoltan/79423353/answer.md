# Stack Overflow Question 79423353 — Answers

- Question ID: 79423353
- Question title: window.__TAURI__ is not available
- Question URL: https://stackoverflow.com/questions/79423353/window-tauri-is-not-available
- Question author: SacredDoggo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79423367
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79423353/window-tauri-is-not-available/79423367#79423367
- Question author: SacredDoggo

### Answer Markdown

The only thing that should be required for this is to enable [`build.withGlobalTauri`](https://v1.tauri.app/v1/api/js/process/) in v1 or [`app.withGlobalTauri`](https://v2.tauri.app/reference/config/#withglobaltauri) in v2 in `tauri.conf.json`.
