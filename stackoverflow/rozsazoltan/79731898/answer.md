# Stack Overflow Question 79731898 — Answers

- Question ID: 79731898
- Question title: Why not working {min-,max-,}w-screen-{breakpoint} following the pattern of {min-,max-,}w-{container_breakpoint}
- Question URL: https://stackoverflow.com/questions/79731898/why-not-working-min-max-w-screen-breakpoint-following-the-pattern-of-min
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79731899
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79731898/why-not-working-min-max-w-screen-breakpoint-following-the-pattern-of-min/79731899#79731899
- Question author: rozsazoltan

### Answer Markdown

The `max-w-screen-{breakpoint}` class was retained solely for better compatibility with v3.

* [Changelog for TailwindCSS `4.0.0-alpha.35`](https://github.com/tailwindlabs/tailwindcss/blob/4d37043fc4b88be50f400bd967c388888ceee0a0/CHANGELOG.md?plain=1#L687) - GitHub
* [`tailwindlabs/tailwindcss` PR #15013 - Bring back `max-w-screen-*` utilities](https://github.com/tailwindlabs/tailwindcss/pull/15013)

The goal is that it will be used less or not at all in new v4 projects. In any case, the new, shorter syntax relying on variables for quick access should be used:
```html
<div class="w-(--breakpoint-lg) bg-emerald-400">...</div>
<div class="w-32 min-w-(--breakpoint-lg) bg-emerald-500">...</div>
<div class="w-999 max-w-(--breakpoint-lg) bg-emerald-600">...</div>
```

For your own purposes, you can define custom functional utilities, allowing you to introduce the missing `w-screen-{breakpoint}` and `min-w-screen-{breakpoint}` utilities:

* https://play.tailwindcss.com/b2QLEjZi36?size=1200x720&file=css

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility w-screen-* {
      width: --value(--breakpoint-*);
    }
    @utility min-w-screen-* {
      min-width: --value(--breakpoint-*);
    }
    </style>

    <div class="w-lg bg-sky-400">...</div>
    <div class="w-32 min-w-lg  bg-sky-500">...</div>
    <div class="w-999 max-w-lg  bg-sky-600">...</div>

    <div class="w-screen-lg bg-orange-400">...</div>
    <div class="w-32 min-w-screen-lg bg-orange-500">...</div>
    <div class="w-999 max-w-screen-lg bg-orange-600">...</div>

    <div class="w-(--breakpoint-lg) bg-emerald-400">...</div>
    <div class="w-32 min-w-(--breakpoint-lg) bg-emerald-500">...</div>
    <div class="w-999 max-w-(--breakpoint-lg) bg-emerald-600">...</div>

<!-- end snippet -->

and if `max-w-screen-{breakpoint}` gets removed later, you can restore it as well:
```css
@utility max-w-screen-* {
  max-width: --value(--breakpoint-*);
}
```
