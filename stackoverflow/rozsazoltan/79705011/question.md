# Stack Overflow Question 79705011

- Question ID: 79705011
- Title: The bg-opacity-* utility no longer exists as of v4 - how could it still be created?
- URL: https://stackoverflow.com/questions/79705011/the-bg-opacity-utility-no-longer-exists-as-of-v4-how-could-it-still-be-creat
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In some cases, it's useful to declare the `bg-opacity` value **without using a modifier**.

So instead of writing `bg-sky-500/50`, I'd prefer to use `bg-sky-500 bg-opacity-50` in v4 as well.

However, it works in v3:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="size-16 bg-sky-500"></div>
    <div class="size-16 bg-sky-500 bg-opacity-50"></div>

<!-- end snippet -->

but no longer in v4:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="size-16 bg-sky-500"></div>
    <div class="size-16 bg-sky-500 bg-opacity-50"></div>

<!-- end snippet -->
