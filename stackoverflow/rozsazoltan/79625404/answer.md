# Stack Overflow Question 79625404 — Answers

- Question ID: 79625404
- Question title: I'm facing a Tailwind CSS issue after deploying on Render
- Question URL: https://stackoverflow.com/questions/79625404/im-facing-a-tailwind-css-issue-after-deploying-on-render
- Question author: shirin es
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79625482
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79625404/im-facing-a-tailwind-css-issue-after-deploying-on-render/79625482#79625482
- Question author: shirin es

### Answer Markdown

You're using TailwindCSS v4. Most AI responses and online resources are written for v3, so they're not relevant. The `@tailwind` directive is no longer used in v4, so your first code snippet was imported correctly.

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

As a note on the first snippet: imports should always be placed at the top of the file, like this:

> Browsers require that `@import` statements come before any other rules, so URL imports need to be above imports like `@import "tailwindcss"` which are inlined in the compiled CSS.
> <hr>
> 
> Source: [Customizing your theme with `--font-*` namespace](https://tailwindcss.com/docs/font-family#customizing-your-theme) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@font-face {
  font-family: "Kodchasan";
  src: url("/src/assets/fonts/Kodchasan-Light.ttf") format("truetype");
  font-weight: normal;
  font-style: normal;
}

@theme {
  --font-kodchasan: Kodchasan, "sans-serif";
}

@layer base {
  body {
    font-family: "Kodchasan", sans-serif;
  }
}
```

* [Custom @font-face Font Ignored by Tailwind CSS v4 with Vite and React](https://stackoverflow.com/a/79575119/15167500) - StackOverflow
