# Stack Overflow Question 79580715 — Answers

- Question ID: 79580715
- Question title: The default classic styling of HTML elements is lost when I import TailwindCSS into my project
- Question URL: https://stackoverflow.com/questions/79580715/the-default-classic-styling-of-html-elements-is-lost-when-i-import-tailwindcss-i
- Question author: Ganesh Wadule
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79580739
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79580715/the-default-classic-styling-of-html-elements-is-lost-when-i-import-tailwindcss-i/79580739#79580739
- Question author: Ganesh Wadule

### Answer Markdown

This is caused by TailwindCSS Preflight. It resets all the default CSS styling to avoid interfering with you. It can be disabled if you import TailwindCSS differently into the `main.css`:

* [Base Styles: Preflight](https://tailwindcss.com/docs/preflight) - TailwindCSS v4 Docs

```css
/* instead of @import "tailwindcss"; use this: */

@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);

/* this is caused by Preflight,
   which resets the default styles,
   so this is not needed */
/* @import "tailwindcss/preflight.css" layer(base); */

@import "tailwindcss/utilities.css" layer(utilities);
```

* [Example without Preflight (the result of the previous CSS)](https://play.tailwindcss.com/GzeRYevWKr?file=css) - TailwindCSS v4 Playground
* [Example with Preflight](https://play.tailwindcss.com/h7MWdw4kUC?file=css) - TailwindCSS v4 Playground
* [Example with Preflight by `@import "tailwindcss";`](https://play.tailwindcss.com/ViUhmWA7nI?file=css) - TailwindCSS v4 Playground
