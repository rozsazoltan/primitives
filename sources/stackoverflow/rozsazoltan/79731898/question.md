# Stack Overflow Question 79731898

- Question ID: 79731898
- Title: Why not working {min-,max-,}w-screen-{breakpoint} following the pattern of {min-,max-,}w-{container_breakpoint}
- URL: https://stackoverflow.com/questions/79731898/why-not-working-min-max-w-screen-breakpoint-following-the-pattern-of-min
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have been using the `max-w-screen-{breakpoint}` example since v3. However, it still works in v4, but I can't find any mention of it in the documentation.

* https://tailwindcss.com/docs/max-width#using-the-container-scale

I'm more interested in why, if `max-w-screen-lg` works, `w-screen-lg` doesn't produce any result.
At the same time, the example given in the docs uses `max-w-lg` (the same as `max-w-screen-lg`, but container-specific), and `w-lg` (also container-specific) works.
Even with the `min-*` prefix, only the container-specific `min-w-lg` works - `min-w-screen-lg` does not.

* https://play.tailwindcss.com/qMDDQ2iWmq?size=1200x720

But since the behavior with `max-w-screen-lg` is undocumented, the question is only hypothetical.

The feature can currently be used with variables (`w-(--breakpoint-lg)`), but this makes the behavior of `max-w-screen-{breakpoint}` feel inconsistent. Since based on how the syntax works, I would expect it to work both with the `min-` or without prefix.

* https://play.tailwindcss.com/nuv7YpbPFq?size=1200x720

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="w-lg bg-sky-400">...</div>
    <div class="w-32 min-w-lg  bg-sky-500">...</div>
    <div class="w-999 max-w-lg  bg-sky-600">...</div>

    <div class="w-screen-lg bg-orange-400">... (not working)</div>
    <div class="w-32 min-w-screen-lg bg-orange-500">... (not working)</div>
    <div class="w-999 max-w-screen-lg bg-orange-600">...</div>

    <div class="w-(--breakpoint-lg) bg-emerald-400">...</div>
    <div class="w-32 min-w-(--breakpoint-lg) bg-emerald-500">...</div>
    <div class="w-999 max-w-(--breakpoint-lg) bg-emerald-600">...</div>

<!-- end snippet -->
