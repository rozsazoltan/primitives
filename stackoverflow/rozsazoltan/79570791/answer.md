# Stack Overflow Question 79570791 — Answers

- Question ID: 79570791
- Question title: How to use theme configuration in newer css first approach of Tailwind
- Question URL: https://stackoverflow.com/questions/79570791/how-to-use-theme-configuration-in-newer-css-first-approach-of-tailwind
- Question author: Balaji Venkatraman
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79570803
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79570791/how-to-use-theme-configuration-in-newer-css-first-approach-of-tailwind/79570803#79570803
- Question author: Balaji Venkatraman

### Answer Markdown

Starting from v4, using `tailwind.config.js` is no longer required. Instead, Tailwind now prefers the use of new CSS-first directives for configuration.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Problem installing TailwindCSS with Vite, after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

By default, dark mode is based on the user's `prefers-color-scheme` setting. If you want to toggle dark mode manually using the .dark class, you need to configure it accordingly.
* [TailwindCSS dark mode can't change <html> or add class="dark" tag on production](https://stackoverflow.com/a/79423955/15167500) - StackOverflow

To customize your theme, you should use the `@theme` directive. This uses predefined namespaces as outlined in the documentation.
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow

Here are some related helpful questions:
* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

Specifically, your configuration looks like this:

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --breakpoint-xs: 475px;

  --color-primary-100: #FFE8F0;
  --color-primary: #EE2B69;
  --color-secondary: #FBE843;
  --color-black-100: #333333;
  --color-black-200: #141413;
  --color-black-300: #7D8087;
  --color-black: #000000;
  --color-white-100: #F7F7F7;
  --color-white: #FFFFFF;

  --font-work-sans: var(--font-work-sans);

  --radius-lg: var(--radius);
  --radius-md: calc(var(--radius) - 2px);
  --radius-sm: calc(var(--radius) - 4px);

  --shadow-100: 2px 2px 0px 0px rgb(0, 0, 0);
  --shadow-200: 2px 2px 0px 2px rgb(0, 0, 0);
  --shadow-300: 2px 2px 0px 2px rgb(238, 43, 105);
}
```
