# Stack Overflow Question 79704579 — Answers

- Question ID: 79704579
- Question title: --border-style-* namespace doesn't work like the --border-width-* namespace; custom border-style values cannot be declared by @theme
- Question URL: https://stackoverflow.com/questions/79704579/border-style-namespace-doesnt-work-like-the-border-width-namespace-cus
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79704580
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79704579/border-style-namespace-doesnt-work-like-the-border-width-namespace-cus/79704580#79704580
- Question author: rozsazoltan

### Answer Markdown

Yes, this is an undocumented part of TailwindCSS. In general, these undocumented namespaces have been created for all width-related values.

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

It's interesting that `border-style` doesn't actually work as expected, but with the use of `@utility`, this custom namespace can easily be created for our purposes.

* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Matching theme values](https://tailwindcss.com/docs/adding-custom-styles#matching-theme-values) - TailwindCSS v4 Docs
* [Combining multiple utilities to avoid code duplication; attaching a prefix to `--value` due to utility name shortening](https://stackoverflow.com/a/79656982/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --border-style-inset: inset; /* working */
      --border-style-custom: dashed double none dotted; /* working */
      --border-width-md: 20px; /* working */
      --border-width-xl: 30px; /* working */
    }

    @utility border-* {
      border-style: --value(--border-style-*);
    }
    </style>

    <div class="flex">
      <div class="border-dotted border-md border-emerald-500 size-40 bg-emerald-100 m-2">dotted & md</div>
      <div class="border-inset border-xl border-sky-500 size-40 bg-sky-100 m-2">inset & xl</div>
      <div class="border-custom border-md border-orange-500 size-40 bg-orange-100 m-2">custom & md</div>
    </div>

<!-- end snippet -->

**Note**: _The developer needs to ensure that custom style and width names for borders are created consistently. Two names cannot conflict with each other, because in that case it would be impossible to determine whether it's referring to the style or the width._
