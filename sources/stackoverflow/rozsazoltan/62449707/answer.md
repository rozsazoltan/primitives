# Stack Overflow Question 62449707 — Answers

- Question ID: 62449707
- Question title: Compile Tailwind CSS with imported custom SCSS components
- Question URL: https://stackoverflow.com/questions/62449707/compile-tailwind-css-with-imported-custom-scss-components
- Question author: ntt
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79545135
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/62449707/compile-tailwind-css-with-imported-custom-scss-components/79545135#79545135
- Question author: ntt

### Answer Markdown

_I know the question was based on TailwindCSS v3, but newcomers will increasingly use v4, so I'll provide a v4-related answer._

Starting from TailwindCSS v4, Sass, Less, and Stylus preprocessors are no longer supported, so you need to move away from them entirely.

### Deprecated: preprocessors support

> ##### Sass, Less, and Stylus
> Tailwind CSS v4.0 is a full-featured CSS build tool designed for a specific workflow, and is not designed to be used with CSS preprocessors like Sass, Less, or Stylus.
> 
> Think of Tailwind CSS itself as your preprocessor — you shouldn't use Tailwind with Sass for the same reason you wouldn't use Sass with Stylus.
> 
> Since Tailwind is designed for modern browsers, you actually don't need a preprocessor for things like nesting or variables, and Tailwind itself will do things like bundle your imports and add vendor prefixes.

* [Compatibility](https://tailwindcss.com/docs/compatibility#sass-less-and-stylus) - TailwindCSS v4 Docs

See more:
 * [Deprecated: preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow
 * [`tailwindlabs/tailwindcss` #15716 by Robin Malfait:<br>Migration tool doesn't recognize .scss files](https://github.com/tailwindlabs/tailwindcss/issues/15716#issuecomment-2619593290) - GitHub
 * [`tailwindlabs/tailwindcss` #16793 by Philipp Spiess:<br>TailwindCSS v4 why ignores .scss files](https://github.com/tailwindlabs/tailwindcss/discussions/16793#discussioncomment-12311565) - GitHub
 * [What's breaking changes from TailwindCSS v4](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
 * [Changed `npx tailwindcss` to `npx @tailwindcss/cli`](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
