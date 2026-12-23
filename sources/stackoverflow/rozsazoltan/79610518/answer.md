# Stack Overflow Question 79610518 — Answers

- Question ID: 79610518
- Question title: Why won't HeroUI's component load with css using NextJS
- Question URL: https://stackoverflow.com/questions/79610518/why-wont-herouis-component-load-with-css-using-nextjs
- Question author: Hendrick
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79610631
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79610518/why-wont-herouis-component-load-with-css-using-nextjs/79610631#79610631
- Question author: Hendrick

### Answer Markdown

### Using ES module PostCSS configuration

Just use `postcss.config.mjs` instead of `postcss.config.js` as [documentation](https://tailwindcss.com/docs/installation/framework-guides/nextjs) recommended.

* [How to install TailwindCSS v4 with Next.js](https://stackoverflow.com/a/79500392/15167500) - StackOverflow
* [Tailwind CSS classes not applying in Next.js](https://stackoverflow.com/a/79566993/15167500) - StackOverflow

### Use CSS layers

> The `@layer` CSS [at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_syntax/At-rule) is used to declare a cascade layer and can also be used to define the order of precedence in case of multiple cascade layers.

* [CSS: `@layer` at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) - MDN Docs

Pay close attention to the fact that the unlayered styles you mentioned in your question are stronger than the styles placed within a TailwindCSS layer, so they will always override them.

```css
body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}
```

* [`@layer` priority](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description) - MDN Docs
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow

It's best to place all default styles into the `base` layer:

```css
@layer base {
  body {
    background: var(--background);
    color: var(--foreground);
    font-family: Arial, Helvetica, sans-serif;
  }
}
```

* [What is the purpose of the TailwindCSS `@layer` directive?](https://stackoverflow.com/a/79558193/15167500) - StackOverflow
* [TailwindCSS v4 custom breakpoint was not successfully applied](https://stackoverflow.com/a/79535531/15167500) - StackOverflow
