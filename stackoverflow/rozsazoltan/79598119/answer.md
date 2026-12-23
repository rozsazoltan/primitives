# Stack Overflow Question 79598119 — Answers

- Question ID: 79598119
- Question title: @import must precede all other statements (besides @charset or empty @layer)
- Question URL: https://stackoverflow.com/questions/79598119/import-must-precede-all-other-statements-besides-charset-or-empty-layer
- Question author: Micah Nyakango
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79598392
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79598119/import-must-precede-all-other-statements-besides-charset-or-empty-layer/79598392#79598392
- Question author: Micah Nyakango

### Answer Markdown

The `@import 'tailwindcss';` actually contains some layer declarations. Therefore, you need to place the fonts and other imports before it, like this:

```css
@import url("https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,100..900;1,100..900&display=swap");
@import "tailwindcss";
```

The code will look like this after resolving the TailwindCSS import:

* [Base styles: Preflight](https://tailwindcss.com/docs/preflight) - TailwindCSS v4 Docs

```css
@import url("https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,100..900;1,100..900&display=swap");

@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

Then, the appropriate TailwindCSS styles will be placed under the corresponding `@layer`, replacing the three TailwindCSS imports.
