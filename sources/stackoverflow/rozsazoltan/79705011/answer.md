# Stack Overflow Question 79705011 — Answers

- Question ID: 79705011
- Question title: The bg-opacity-* utility no longer exists as of v4 - how could it still be created?
- Question URL: https://stackoverflow.com/questions/79705011/the-bg-opacity-utility-no-longer-exists-as-of-v4-how-could-it-still-be-creat
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79705012
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79705011/the-bg-opacity-utility-no-longer-exists-as-of-v4-how-could-it-still-be-creat/79705012#79705012
- Question author: rozsazoltan

### Answer Markdown

Exactly - due to the use of modifiers, in most cases there's no longer a need for a separate `bg-opacity-*` utility.

### Check out the new guidelines: modifier (recommended)

* [Removed deprecated utilities, e.g. `bg-opacity-*`](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities)

> Use opacity modifiers like `bg-black/50`

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="size-16 bg-sky-500"></div>
    <div class="size-16 bg-sky-500/50"></div>

<!-- end snippet -->

**Note**: _If you're just looking for an alternative for `bg-opacity`, this `bg-color/opacity` e.g. `bg-sky-500/50` might work for you as well - and you may not need the exact old `bg-opacity` utility._

### Restoring legacy `bg-opacity-*` in a specific use case

However, if you still need it, you can reintroduce it with the following adjustments:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility bg-opacity-* {
      --background-opacity: calc(100% - --value(integer) * 1%);
    }

    @utility bg-* {
      background-color: color-mix(in oklab, --value(--color-*, [*]) var(--background-opacity, 100%), transparent);
    }
    </style>

    <div class="size-16 bg-sky-500"></div>
    <div class="size-16 bg-sky-500 bg-opacity-50"></div>

<!-- end snippet -->

**Note**: _When modifying the `bg-*` utility, there's no need for an `@supports` check or a fallback value - TailwindCSS still handles that for you._
