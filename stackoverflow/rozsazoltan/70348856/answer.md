# Stack Overflow Question 70348856 — Answers

- Question ID: 70348856
- Question title: Error: PostCSS plugin tailwindcss requires PostCSS 8(update v2 to v3)
- Question URL: https://stackoverflow.com/questions/70348856/error-postcss-plugin-tailwindcss-requires-postcss-8update-v2-to-v3
- Question author: MAGICK
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79418050
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70348856/error-postcss-plugin-tailwindcss-requires-postcss-8update-v2-to-v3/79418050#79418050
- Question author: MAGICK

### Answer Markdown

### From Tailwind CSS v4 onwards

Starting from v4, the TailwindCSS package has separated the PostCSS and CLI modules - which are not needed by everyone - into dedicated packages: `@tailwindcss/postcss` and `@tailwindcss/cli`.

For installation, `@tailwindcss/postcss` is required from v4 onwards, which in tested with PostCSS v8.4.

Conclusion: **From v4 onwards, using PostCSS 8.x is a minimum requirement**.

* [Get started TailwindCSS with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs

```
npm install tailwindcss @tailwindcss/postcss postcss
```
