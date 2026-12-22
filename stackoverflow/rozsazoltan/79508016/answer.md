# Stack Overflow Question 79508016 — Answers

- Question ID: 79508016
- Question title: My react and tailwind app are applying the class but the style does not change
- Question URL: https://stackoverflow.com/questions/79508016/my-react-and-tailwind-app-are-applying-the-class-but-the-style-does-not-change
- Question author: Luckkks
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79511050
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79508016/my-react-and-tailwind-app-are-applying-the-class-but-the-style-does-not-change/79511050#79511050
- Question author: Luckkks

### Answer Markdown

### CSS-first configuration from TailwindCSS v4

Since you're using v4, you don't need the `tailwind.config.js` file; instead, you should use the CSS-first directives.

* [CSS-first configuration](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Blog
* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
* [New configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

In CSS-first, you can define custom styles using the `@theme` directive.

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

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs

> Theme variables are defined in namespaces and each namespace corresponds to one or more utility class or variant APIs.

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [Default theme variable reference](https://tailwindcss.com/docs/theme#default-theme-variable-reference) - TailwindCSS v4 Docs

### How to use legacy JavaScript based configuration

However, it is still possible to continue using the `tailwind.config.js` through the `@config` directive.

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

Related:
* [What's changed in TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500)
