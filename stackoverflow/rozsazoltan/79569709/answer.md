# Stack Overflow Question 79569709 — Answers

- Question ID: 79569709
- Question title: TailwindCSS v4 generates bloated CSS with styles not used in the project
- Question URL: https://stackoverflow.com/questions/79569709/tailwindcss-v4-generates-bloated-css-with-styles-not-used-in-the-project
- Question author: user435421
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79570180
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79569709/tailwindcss-v4-generates-bloated-css-with-styles-not-used-in-the-project/79570180#79570180
- Question author: user435421

### Answer Markdown

Actually, [Wongjn described exactly](https://stackoverflow.com/a/79569733/15167500) what you need; but it's neither mentioned in the documentation nor here that, in order to preserve `prefix()` and `source()`, you need to include them in both imports.

```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme) prefix(tw);
@import "tailwindcss/utilities.css" layer(utilities) source(none);

@source "../content_script";
```

* [`tailwindlabs/tailwindcss.com` issue #2144: v4 config conversion for prefix and important, selector strategy](https://github.com/tailwindlabs/tailwindcss.com/issues/2144) - GitHub (TailwindCSS Docs)
* [`tailwindlabs/tailwindcss.com` issue #2145: how to pass `theme(static)`, `source()`, `prefix()`, `important` when Disable Preflight](https://github.com/tailwindlabs/tailwindcss.com/issues/2145) - GitHub (TailwindCSS Docs)
