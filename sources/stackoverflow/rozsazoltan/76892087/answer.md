# Stack Overflow Question 76892087 — Answers

- Question ID: 76892087
- Question title: Laravel10, Interia, svelte setting shows warning
- Question URL: https://stackoverflow.com/questions/76892087/laravel10-interia-svelte-setting-shows-warning
- Question author: ISHITOYA Kentaro
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78371940
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76892087/laravel10-interia-svelte-setting-shows-warning/78371940#78371940
- Question author: ISHITOYA Kentaro

### Answer Markdown

### Svelte 4.x or lower

Community write about a similar issue in the [sveltejs/svelte #4652](https://github.com/sveltejs/svelte/issues/4652). The warnings only appear in the development environment, aiding the developer's work, but if confident, they can ignore the console suggestions. However, in the production code, none of these warnings will appear.

### Svelte 5.x

From Svelte 5.x onwards, they have [fixed similar prop-not-found errors](https://github.com/sveltejs/svelte/issues/4652#issuecomment-2030917435).
