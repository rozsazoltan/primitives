# Stack Overflow Question 69662576 — Answers

- Question ID: 69662576
- Question title: 'tailwindcss' is not recognized as an internal or external command
- Question URL: https://stackoverflow.com/questions/69662576/tailwindcss-is-not-recognized-as-an-internal-or-external-command
- Question author: SMEET KOTHARI
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79401979
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/69662576/tailwindcss-is-not-recognized-as-an-internal-or-external-command/79401979#79401979
- Question author: SMEET KOTHARI

### Answer Markdown

Starting from TailwindCSS v4, the `npx tailwindcss` command has been deprecated. The package has been split into several different parts, and the CLI, which isn't necessary for many users, has been moved to the `@tailwindcss/cli` package. It is now available as `npx @tailwindcss/cli`. See here:

* [Get started with Tailwind CSS with Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli) - TailwindCSS v4 Docs
* [TailwindCSS v4 Alpha: Using the CLI](https://tailwindcss.com/blog/tailwindcss-v4-alpha#using-the-cli)
* [Problem installing TailwindCSS after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
