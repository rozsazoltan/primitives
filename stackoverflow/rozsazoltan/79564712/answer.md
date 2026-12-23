# Stack Overflow Question 79564712 — Answers

- Question ID: 79564712
- Question title: Why aren't my custom styles from tailwind.config.ts applied in a Next.js 15 project with tailwindcss 4.1.3?
- Question URL: https://stackoverflow.com/questions/79564712/why-arent-my-custom-styles-from-tailwind-config-ts-applied-in-a-next-js-15-proj
- Question author: Sergey F
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79565795
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79564712/why-arent-my-custom-styles-from-tailwind-config-ts-applied-in-a-next-js-15-proj/79565795#79565795
- Question author: Sergey F

### Answer Markdown

Starting from TailwindCSS v4, the use of `tailwind.config.ts` will be removed. Instead, a CSS-first configuration approach is being introduced.

* [Configuring Tailwind: Importing Styles](https://nextjs.org/docs/app/building-your-application/styling/tailwind-css#importing-styles) - Next.js Docs
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives#directives) - TailwindCSS v4 Docs

You can declare custom colors using the `@theme` directive:

* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow

```css
@import "tailwindcss";

@theme {
  --font-display: "Satoshi", "sans-serif";
  --breakpoint-3xl: 120rem;
  --color-avocado-100: oklch(0.99 0 0);
  --color-avocado-200: oklch(0.98 0.04 113.22);
  --color-avocado-300: oklch(0.94 0.11 115.03);
  --color-avocado-400: oklch(0.92 0.19 114.08);
  --color-avocado-500: oklch(0.84 0.18 117.33);
  --color-avocado-600: oklch(0.53 0.12 118.34);
  --ease-fluid: cubic-bezier(0.3, 0, 0, 1);
  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);
  /* ... */
}
```

Or you can manually re-enable the use of `tailwind.config.ts` by using the `@config` directive:

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
