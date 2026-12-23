# Stack Overflow Question 79603522 — Answers

- Question ID: 79603522
- Question title: Can Tailwind CSS work with dynamic Shopify liquid variables?
- Question URL: https://stackoverflow.com/questions/79603522/can-tailwind-css-work-with-dynamic-shopify-liquid-variables
- Question author: Sheldon
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79605313
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79603522/can-tailwind-css-work-with-dynamic-shopify-liquid-variables/79605313#79605313
- Question author: Sheldon

### Answer Markdown

**TLDR**: _Use CSS variables within TailwindCSS classes._

### Problem

The problem with the example mentioned in the question is that TailwindCSS does not generate class names and CSS code at runtime. That would result in too much unnecessary compilation. TailwindCSS runs during development on every code update and once during the build process.

> Since Tailwind scans your source files as plain text, it has no way of understanding string concatenation or interpolation in the programming language you're using.

* [Don't construct class names dynamically](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names) - TailwindCSS v4 Docs

### Solution

To make what you want in your second example work, you need to declare the CSS variable in the `:root`, and then use that fixed CSS variable name instead of the dynamic value. This is a fixed reference point that persists through the build - even though its actual value will only be known at runtime. So just use CSS variables within TailwindCSS classes.

### TailwindCSS v4

* [Variables in arbitrary values](https://tailwindcss.com/docs/upgrade-guide#variables-in-arbitrary-values) - TailwindCSS v4 Docs
```html
<style>
:root {
  --page-width: {{ settings.page_width }}px; /* 1400px */
}
</style>

<div class="max-w-(--page-width)">
  Content here
</div>
```

### TailwindCSS v3

* [CSS variables in arbitrary values](https://v3.tailwindcss.com/docs/adding-custom-styles#resolving-ambiguities) - TailwindCSS v3 Docs
```html
<style>
:root {
  --page-width: {{ settings.page_width }}px; /* 1400px */
}
</style>

<div class="max-w-[var(--page-width)]">
  Content here
</div>
```

### Nevertheless...

Even when using TailwindCSS, you can freely use "vanilla" CSS - the two are not mutually exclusive. In fact, you can even use TailwindCSS variables within your own native CSS.

* [Variables from TailwindCSS](https://tailwindcss.com/docs/compatibility#variables) - TailwindCSS v4 Docs
* [Using the `theme()` function](https://tailwindcss.com/docs/upgrade-guide#using-the-theme-function) - Difference between v3 and v4 (from v4 upgrade docs)
* [Functions and directives: `theme()`](https://tailwindcss.com/docs/functions-and-directives#theme-function) - TailwindCSS v4 Docs

### Safelist in TailwindCSS v4

I'd like to point out—since you're referring to `tailwind.config.js` but also mentioned that you're using TailwindCSS v4 - that starting with v4, this configuration file is no longer used by default. Instead, a CSS-first configuration approach was introduced.

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

Even if you still use `tailwind.config.js` in v4, the safelist key is not available to you. Support for adding certain classes to the safelist using the `@source inline` directive in CSS-first mode was only introduced in v4.1, and even then, it's recommended to use it as sparingly as possible.

* [How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?](https://stackoverflow.com/a/79406229/15167500) - StackOverflow
