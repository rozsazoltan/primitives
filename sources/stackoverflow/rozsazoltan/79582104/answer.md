# Stack Overflow Question 79582104 — Answers

- Question ID: 79582104
- Question title: Usage of Tailwind 4 @apply directive in NextJS React .module.css
- Question URL: https://stackoverflow.com/questions/79582104/usage-of-tailwind-4-apply-directive-in-nextjs-react-module-css
- Question author: Zoltan Hernyak
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79582610
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79582104/usage-of-tailwind-4-apply-directive-in-nextjs-react-module-css/79582610#79582610
- Question author: Zoltan Hernyak

### Answer Markdown

### Deprecated preprocessors support

Please note that as of v4, TailwindCSS officially does not support SCSS. Therefore, any issues arising from SCSS usage can typically be resolved simply by avoiding SCSS altogether.

* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow

### CSS Modules Compatibility

As of TailwindCSS v4, the official recommendation is to avoid using `@apply` in connection with external modules. This can lead to excessive duplication and a larger compiled CSS output. See posts from one of the TailwindCSS creators for more details:

* [css(unknownAtRules): Unknown at rule `@apply`](https://stackoverflow.com/a/79449440/15167500) - StackOverflow

> Tailwind is compatible with CSS modules and can co-exist with them if you are introducing Tailwind into a project that already uses them, but **we don't recommend using CSS modules and Tailwind together** if you can avoid it.

* [CSS modules](https://tailwindcss.com/docs/compatibility#css-modules) - TailwindCSS v4 Docs

Instead, use references to the appropriate variables:
```css
.green {
  color: var(--color-green-500);
}
```
