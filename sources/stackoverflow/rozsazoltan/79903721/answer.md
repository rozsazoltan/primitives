# Stack Overflow Question 79903721 — Answers

- Question ID: 79903721
- Question title: `prefix()` does not work for `tailwindcss/utilities.css` when preflight and theme are excluded
- Question URL: https://stackoverflow.com/questions/79903721/prefix-does-not-work-for-tailwindcss-utilities-css-when-preflight-and-them
- Question author: Phong Vũ
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79903966
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79903721/prefix-does-not-work-for-tailwindcss-utilities-css-when-preflight-and-them/79903966#79903966
- Question author: Phong Vũ

### Answer Markdown

By skipping the preflight, there are no default styles applied by default; colors and other values can be overridden. TailwindCSS only includes the necessary code in the compiled production CSS anyway, so this import is not a problem.

* [TailwindCSS Playground](https://play.tailwindcss.com/vc6n6Fntgz)

```css
@import "tailwindcss/theme.css" prefix(tw);
@import "tailwindcss/utilities.css";
```

If you don't need the default values, you can simply remove them all.

* [TailwindCSS Playground](https://play.tailwindcss.com/GdLtiLDjRx)

```css
@import "tailwindcss/theme.css" prefix(tw);
@import "tailwindcss/utilities.css";

/* Disable all namespaces added by theme.css */
@theme {
  --*: initial;
}

/* After that, you can set the configuration with your own values */
@theme {
  --spacing: 4px;
  --color-brand: #555;
}
```
