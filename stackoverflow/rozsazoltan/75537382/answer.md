# Stack Overflow Question 75537382 — Answers

- Question ID: 75537382
- Question title: Custom CSS class with Tailwind variants
- Question URL: https://stackoverflow.com/questions/75537382/custom-css-class-with-tailwind-variants
- Question author: cross19xx
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79838966
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75537382/custom-css-class-with-tailwind-variants/79838966#79838966
- Question author: cross19xx

### Answer Markdown

Starting from TailwindCSS v4, you can declare utilities inside `@utility`. Utilities declared this way can be used inline in HTML with variants. With a functional utility, it won't be statically tied to a single color - you can create your `bordershadow-*` utility for every color.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility bordershadow-* {
      box-shadow: --value(--color-*) 0 10px 10px 0, --value(--color-*) 0 0 0 3px;
    }
    </style>

    <div class="m-4 flex gap-4">
      <div class="p-4 size-32 bordershadow-amber-400 hover:bordershadow-amber-600">...</div>
      <div class="p-4 size-32 bordershadow-emerald-400 hover:bordershadow-emerald-600">...</div>
      <div class="p-4 size-32 bordershadow-sky-400 hover:bordershadow-sky-600">...</div>
    </div>

<!-- end snippet -->

Within a utility, you can also reference variants, e.g., `dark`, to define global light/dark mode behavior, etc.

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility bordershadow-* {
      box-shadow: --value(--color-*) 0 5px 5px 0, --value(--color-*) 0 0 0 1px;
      
      @variant lg {
        box-shadow: --value(--color-*) 0 10px 10px 0, --value(--color-*) 0 0 0 3px;
      }
    }
    </style>

    <div class="m-4 flex gap-4">
      <div class="p-4 size-32 bordershadow-amber-400 hover:bordershadow-amber-600">...</div>
      <div class="p-4 size-32 bordershadow-emerald-400 hover:bordershadow-emerald-600">...</div>
      <div class="p-4 size-32 bordershadow-sky-400 hover:bordershadow-sky-600">...</div>
    </div>

<!-- end snippet -->

Moreover, using a modifier, you can declare two different colors for borders/shadows.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility bordershadow-* {
      --optional-border-color: --modifier(--color-*);
      box-shadow: --value(--color-*) 0 10px 10px 0, var(--optional-border-color, --value(--color-*)) 0 0 0 3px;
    }
    </style>

    <div class="m-4 flex gap-4">
      <div class="p-4 size-32 bordershadow-amber-400/emerald-500 hover:bordershadow-amber-600">...</div>
      <div class="p-4 size-32 bordershadow-emerald-400/purple-500 hover:bordershadow-emerald-600">...</div>
      <div class="p-4 size-32 bordershadow-sky-400/white hover:bordershadow-sky-600">...</div>
    </div>

<!-- end snippet -->

And not just colors - you can similarly create utilities for sizes as well.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility bordershadow-* {
      --border-width: calc(--value(integer) * 1px); /* for bordershadow-5 --> 5px */
      --border-width: --value([length]); /* for bordershadow-[10px] --> 10px */
      
      --optional-border-width: calc(--modifier(integer) * 1px); /* for bordershadow-{...}/5 --> 5px */
      --optional-border-width: --modifier([length]); /* for bordershadow-{...}/[10px] --> 10px */
      
      --optional-border-color: --modifier(--color-*);
      
      box-shadow: --value(--color-*) 0 var(--border-width) var(--border-width) 0, var(--optional-border-color, --value(--color-*)) 0 0 0 var(--optional-border-width, var(--border-width));
    }
    </style>

    <div class="m-4 flex gap-4">
      <div class="p-4 size-32 bordershadow-5 bordershadow-amber-400/emerald-500 hover:bordershadow-amber-600">...</div>
      <div class="p-4 size-32 bordershadow-10 bordershadow-emerald-400/purple-500 hover:bordershadow-emerald-600">...</div>
      <div class="p-4 size-32 bordershadow-5/10 bordershadow-sky-400/yellow-100 hover:bordershadow-sky-600">...</div>
    </div>

<!-- end snippet -->

References:
* [**How to can create (functional) utilities with `@utility` without plugin**](https://stackoverflow.com/a/79771971/15167500)
* [Combining multiple utilities to avoid code duplication; attaching a prefix to --value due to utility name shortening](https://stackoverflow.com/q/79656981/15167500)
* [Why not working {min-,max-,}w-screen-{breakpoint} following the pattern of {min-,max-,}w-{container_breakpoint}](https://stackoverflow.com/q/79731898/15167500)
