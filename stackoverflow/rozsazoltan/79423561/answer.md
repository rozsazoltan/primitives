# Stack Overflow Question 79423561 — Answers

- Question ID: 79423561
- Question title: Using TailwindCSS standalone CLI
- Question URL: https://stackoverflow.com/questions/79423561/using-tailwindcss-standalone-cli
- Question author: Sig
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79423569
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79423561/using-tailwindcss-standalone-cli/79423569#79423569
- Question author: Sig

### Answer Markdown

Starting from v4, the `@tailwind` directive has been deprecated, and instead, you should use `@import "tailwindcss";`. A separate CLI package has been created, so the command is now `npx @tailwindcss/cli` instead of `npx tailwindcss`. By default, the legacy JavaScript-based configuration is no longer used, but you can still use it in v4 with the `@config` directive.

Since some elements of your question have already been answered individually, but had to be explained together in a new compilation, I'll leave the links here from where the sources originate:

* [Removed `@tailwind` directive](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [New configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Changed `npx tailwindcss` to `npx @tailwindcss/cli`](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
