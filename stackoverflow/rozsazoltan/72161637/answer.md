# Stack Overflow Question 72161637 — Answers

- Question ID: 72161637
- Question title: Unexpected unknown at-rule "@tailwind" scss/at-rule-no-unknown
- Question URL: https://stackoverflow.com/questions/72161637/unexpected-unknown-at-rule-tailwind-scss-at-rule-no-unknown
- Question author: Axel
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79544912
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72161637/unexpected-unknown-at-rule-tailwind-scss-at-rule-no-unknown/79544912#79544912
- Question author: Axel

### Answer Markdown

### TailwindCSS v4

Starting from v4, TailwindCSS no longer supports the use of Sass, Less, and Stylus preprocessors, so consider phasing them out. See:

* [Deprecated: preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow

### TailwindCSS v3 and v2

Although the specific question was about the `@tailwind` directive, I believe it might be worth documenting all other TailwindCSS-specific directives in the exception list:

* [Functions and Directives for TailwindCSS v3](https://v3.tailwindcss.com/docs/functions-and-directives) - TailwindCSS v3 Docs
* [Functions and Directives for TailwindCSS v2](https://v2.tailwindcss.com/docs/functions-and-directives) - TailwindCSS v2 Docs

```js
rules: {
  "at-rule-no-unknown": null,
  "scss/at-rule-no-unknown": [
    true,
    {
      "ignoreAtRules": [
        // For TailwindCSS v3 and v2
        "tailwind",
        "layer",
        "apply",
        "config",

        // Extra until TailwindCSS v2
        // "variants",
        // "responsive",
        // "screen",
      ],
    },
  ],
}
```
