# Stack Overflow Question 72730384 — Answers

- Question ID: 72730384
- Question title: @layer utilities is used but no matching @tailwind utilities directive is present
- Question URL: https://stackoverflow.com/questions/72730384/layer-utilities-is-used-but-no-matching-tailwind-utilities-directive-is-presen
- Question author: Malus Jan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79409181
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72730384/layer-utilities-is-used-but-no-matching-tailwind-utilities-directive-is-presen/79409181#79409181
- Question author: Malus Jan

### Answer Markdown

As others have mentioned, until TailwindCSS v3, the postcss-import plugin is required. However, from v4 onwards, this issue no longer occurs.

### From TailwindCSS v4 onwards

> In v3, the `tailwindcss` package was a PostCSS plugin, but in v4 the PostCSS plugin lives in a dedicated `@tailwindcss/postcss` package.
> 
> Additionally, in v4 imports and vendor prefixing is now handled for you automatically, so you can remove `postcss-import` and `autoprefixer` if they are in your project.

* [Upgrade guide: Using PostCSS](https://tailwindcss.com/docs/upgrade-guide#using-postcss) - TailwindCSS v3 to v4
* [Deprecated: preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow

### Until TailwindCSS v3

> One of the most useful features preprocessors offer is the ability to organize your CSS into multiple files and combine them at build time by processing `@import` statements in advance, instead of in the browser.
> 
> The canonical plugin for handling this with PostCSS is `postcss-import`.
> 
> To use it, install the plugin via npm:
> ```
> npm install -D postcss-import
> ```
> 
> Then add it as the very first plugin in your PostCSS configuration:
> ```js
> // postcss.config.js
> module.exports = {
>   plugins: {
>     'postcss-import': {},
>     tailwindcss: {},
>     autoprefixer: {},
>   }
> }
> ```

* [Build-time imports](https://v3.tailwindcss.com/docs/using-with-preprocessors#build-time-imports) - TailwindCSS v3 Docs (Read through the entire text to fully understand how it works.)
* [`tailwindlabs/tailwindcss` #5934: @layer utilities is used but no matching @tailwind utilities directive is present - answer from adamwathan](https://github.com/tailwindlabs/tailwindcss/discussions/5934#discussioncomment-1561182) - GitHub - TailwindCSS v3
