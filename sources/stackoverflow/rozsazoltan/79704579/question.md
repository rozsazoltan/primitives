# Stack Overflow Question 79704579

- Question ID: 79704579
- Title: --border-style-* namespace doesn't work like the --border-width-* namespace; custom border-style values cannot be declared by @theme
- URL: https://stackoverflow.com/questions/79704579/border-style-namespace-doesnt-work-like-the-border-width-namespace-cus
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I know that with `--border-width-*` I can declare custom sizes using descriptive names like `md` or `xl` instead of numbers.

Similarly, I intended to add my custom style using `--border-style-*` (since I noticed the logic that `--border-width-*` actually manages the native CSS [`border-width`](https://developer.mozilla.org/en-US/docs/Web/CSS/border-width) value), so it seemed consistent that the `--border-style-*` namespace would correspond to the native CSS [`border-style`](https://developer.mozilla.org/en-US/docs/Web/CSS/border-style) property. However, it doesn't work as expected.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --border-style-inset: inset; /* not working */
      --border-style-custom: dashed double none dotted; /* not working */
      --border-width-md: 20px; /* working */
      --border-width-xl: 30px; /* working */
    }
    </style>

    <div class="flex">
      <div class="border-dotted border-md border-emerald-500 size-40 bg-emerald-100 m-2">dotted (working) & md (working)</div>
      <div class="border-inset border-xl border-sky-500 size-40 bg-sky-100 m-2">inset (not working) & xl (working)</div>
      <div class="border-custom border-md border-orange-500 size-40 bg-orange-100 m-2">custom (not working) & md (working)</div>
    </div>

<!-- end snippet -->
