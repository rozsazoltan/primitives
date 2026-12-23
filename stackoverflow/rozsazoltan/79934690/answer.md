# Stack Overflow Question 79934690 — Answers

- Question ID: 79934690
- Question title: How can I group Tailwind CSS v4 @variant rules?
- Question URL: https://stackoverflow.com/questions/79934690/how-can-i-group-tailwind-css-v4-variant-rules
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79934691
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79934690/how-can-i-group-tailwind-css-v4-variant-rules/79934691#79934691
- Question author: rozsazoltan

### Answer Markdown

This is supported starting from Tailwind CSS [v4.3](https://github.com/tailwindlabs/tailwindcss/releases/tag/v4.3.0) via the `@variant` grouping syntax introduced in [PR #19996](https://github.com/tailwindlabs/tailwindcss/pull/19996).

You can use commas to define OR conditions, just like in native CSS, and use colons to stack variants in the same way you would in inline Tailwind CSS class names.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3"></script>
    <style type="text/tailwindcss">
    .example {
      width: --spacing(32);
      height: --spacing(32);
      background-color: var(--color-sky-300);
      
      @variant hover:not-focus {
        background-color: var(--color-sky-900);
      }
      
      @variant hover, focus {
        border: 4px solid black;
      }
    }
    </style>

    <input class="example">

<!-- end snippet -->

You can find additional use cases in the PR's test files and comments:
* [`packages/tailwindcss/src/index.test.ts`](https://github.com/tailwindlabs/tailwindcss/pull/19996/changes#diff-0940d78b8921f19a19d9e097889bb17b2a6ed41f2f52091e9761ba6635227afa)

```css
@variant hover { /* ... */ }
@variant focus { /* ... */ }
@variant hover, focus { /* ... */ }
@variant [&:is(:hover,:focus)], disabled { /* ... */ }
@variant hover:focus { /* ... */ }
@variant hover:focus, disabled { /* ... */ }
@variant [&:is(:hover,:focus)]:disabled, aria-disabled:hover { /* ... */ }
/* etc. */
```
