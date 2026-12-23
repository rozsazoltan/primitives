# Stack Overflow Question 64925926 — Answers

- Question ID: 64925926
- Question title: Error: PostCSS plugin tailwindcss requires PostCSS 8
- Question URL: https://stackoverflow.com/questions/64925926/error-postcss-plugin-tailwindcss-requires-postcss-8
- Question author: Niklas Forst
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79418038
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64925926/error-postcss-plugin-tailwindcss-requires-postcss-8/79418038#79418038
- Question author: Niklas Forst

### Answer Markdown

### From Tailwind CSS v4 onwards

Starting from v4, the TailwindCSS package has separated the PostCSS and CLI modules - which are not needed by everyone - into dedicated packages: `@tailwindcss/postcss` and `@tailwindcss/cli`.

For installation, `@tailwindcss/postcss` is required from v4 onwards, which in tested with PostCSS v8.4.

Conclusion: **From v4 onwards, using PostCSS 8.x is a minimum requirement**.

* [Get started TailwindCSS with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs

```
npm install tailwindcss @tailwindcss/postcss postcss
```
