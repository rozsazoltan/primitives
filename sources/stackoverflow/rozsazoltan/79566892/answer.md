# Stack Overflow Question 79566892 — Answers

- Question ID: 79566892
- Question title: Tailwind CSS classes not applying in Next.js 15 app using Turbopack
- Question URL: https://stackoverflow.com/questions/79566892/tailwind-css-classes-not-applying-in-next-js-15-app-using-turbopack
- Question author: Adriano Faletar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79566993
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79566892/tailwind-css-classes-not-applying-in-next-js-15-app-using-turbopack/79566993#79566993
- Question author: Adriano Faletar

### Answer Markdown

### ES modules (ESM) with PostCSS configuration

Basically, your issue is caused by the naming of the PostCSS configuration file. In a modular project, it should be referenced as an `mjs` file; rename it to `postcss.config.mjs`.

I've also written down other useful information here that highlights potential future problems as seen in the question:

### How to properly declare a default style

Since v4, CSS layers play a significant role.

> The `@layer` CSS [at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_syntax/At-rule) is used to declare a cascade layer and can also be used to define the order of precedence in case of multiple cascade layers.

* [CSS: `@layer` at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) - MDN Docs

Unlayered styles like `body` will always be stronger than the TailwindCSS classes. Place them in the base layer to make them weaker.

* [`@layer` priority](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description) - MDN Docs
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow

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

**Note**: _And this is the point where I'd mention that naming colors based on their usage location doesn't seem logical to me. For example, using a color named `--background` for a border or text color would feel inconsistent since that's not its intended purpose. I believe it's better to name colors based on their actual hue, like "orange"; or use a more neutral naming convention such as "primary", "secondary", etc._
