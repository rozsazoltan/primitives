# Stack Overflow Question 70506975 — Answers

- Question ID: 70506975
- Question title: Issues installing Tailwindcss, specifically with "npx tailwindcss init"
- Question URL: https://stackoverflow.com/questions/70506975/issues-installing-tailwindcss-specifically-with-npx-tailwindcss-init
- Question author: Nandril
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79545848
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70506975/issues-installing-tailwindcss-specifically-with-npx-tailwindcss-init/79545848#79545848
- Question author: Nandril

### Answer Markdown

_I know the question was based on TailwindCSS v3, but newcomers will increasingly use v4, so I'll provide a v4-related answer._

Starting from January 2025, with the release of TailwindCSS v4, running npm install tailwindcss will install the new v4 instead of v3. This is important because v4 comes with several breaking changes.

v4 related similar question:
* [Problem installing TailwindCSS with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

### TailwindCSS v3

If you still want to use v3, install it with a specific version:
```none
npm install tailwindcss@3
```

### TailwindCSS v4

If you're looking for breaking changes in v4 (why not working `npx tailwindcss init`), here's a quick summary:
* CSS-first configuration replaces `tailwind.config.js`.
* The `init` process has been removed since it's no longer needed.
* The CLI and PostCSS packages have been separated, so to use `npx tailwindcss`, you now need the `@tailwindcss/cli` package, and the new command is: `npx @tailwindcss/cli`. But for usage with PostCSS or Vite, no CLI command is needed anymore.

See more:
* [Problem installing TailwindCSS with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Can't install TailwindCSS 4 standalone](https://stackoverflow.com/a/79417968/15167500) - StackOverflow
* ['tailwindcss' is not recognized as an internal or external command](https://stackoverflow.com/a/79401979/15167500) - StackOverflow
