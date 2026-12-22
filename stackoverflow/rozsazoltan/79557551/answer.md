# Stack Overflow Question 79557551 — Answers

- Question ID: 79557551
- Question title: How to configure Tailwind CLI in my project
- Question URL: https://stackoverflow.com/questions/79557551/how-to-configure-tailwind-cli-in-my-project
- Question author: Queen Lisa
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79557989
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79557551/how-to-configure-tailwind-cli-in-my-project/79557989#79557989
- Question author: Queen Lisa

### Answer Markdown

You basically did a good job, but...

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

### Deprecated `@tailwind` directives

Starting from TailwindCSS v4, the `@tailwind` directives are deprecated, so there's no need to use them anymore. Instead, you only need to use:
```css
@import "tailwindcss";
```

* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

### Warning from VSCode

The other issue is that VSCode doesn't recognize TailwindCSS-specific directives and shows warnings. You can fix this by installing the official TailwindCSS extension. Follow this:

* [Tailwind CSS v4 - Unknown at rule `@plugin`, `@custom-variant`, `@theme` in global.css](https://stackoverflow.com/a/79513027/15167500) - StackOverflow
