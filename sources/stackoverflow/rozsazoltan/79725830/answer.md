# Stack Overflow Question 79725830 — Answers

- Question ID: 79725830
- Question title: Getting "Cannot apply unknown utility class" in the main CSS file when trying to use standard, not custom utilities
- Question URL: https://stackoverflow.com/questions/79725830/getting-cannot-apply-unknown-utility-class-in-the-main-css-file-when-trying-to
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79725831
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79725830/getting-cannot-apply-unknown-utility-class-in-the-main-css-file-when-trying-to/79725831#79725831
- Question author: rozsazoltan

### Answer Markdown

The issue is caused by the way TailwindCSS is imported. Although it's valid CSS syntax, it's not recommended when using TailwindCSS v4.

* [`@import` formal syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/@import#formal_syntax) - MDN Docs

The TailwindCSS engine detects that in this case, you're not using TailwindCSS directly in `./src/index.css` main CSS file, but rather treating it as an external module. Therefore, it requires the use of `@reference`.

Instead, you should import TailwindCSS like this - without using `url()`:

* [Removed `@tailwind` directives;<br>_use `@import "tailwindcss";` from v4](https://tailwindcss.com/docs/upgrade-guide#removed-tailwind-directives) - TailwindCSS v4 Docs

```css
@import "tailwindcss"; /* instead of @import url("tailwindcss"); */

@layer base {
  body {
    @apply bg-slate-50; /* Working successfully */
  }
}
```

Read more:
* [`tailwindlabs/tailwindcss` #17724<br>\_`@import url("tailwindcss");` is not worked, only `@import "tailwindcss";`](https://github.com/tailwindlabs/tailwindcss/issues/17724#issuecomment-2817303360) - GitHub
