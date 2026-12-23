# Stack Overflow Question 74429397 — Answers

- Question ID: 74429397
- Question title: What is the purpose of the Tailwind @layer directive?
- Question URL: https://stackoverflow.com/questions/74429397/what-is-the-purpose-of-the-tailwind-layer-directive
- Question author: Velidan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79558193
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/74429397/what-is-the-purpose-of-the-tailwind-layer-directive/79558193#79558193
- Question author: Velidan

### Answer Markdown

Basically, [@IharAljaksszejenka has shared everything](https://stackoverflow.com/a/74432943/15167500) worth knowing. However, with [the release of TailwindCSS v4](https://stackoverflow.com/a/79383884/15167500), some structural changes have occurred.

## `@layer`

> The `@layer` CSS [at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_syntax/At-rule) is used to declare a cascade layer and can also be used to define the order of precedence in case of multiple cascade layers.

* [CSS: `@layer` at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) - MDN Docs

The `@tailwind` directives have been removed. Instead, can add all TailwindCSS layers and styling to our project with a single import:
```css
@import "tailwindcss";
```

* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

This import is, by the way, a shorthand for this:
```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

* [When you import `tailwindcss`; what injected automatically](https://tailwindcss.com/docs/preflight#overview) - TailwindCSS v4 Docs
* [Preflight from TailwindCSS v4](https://stackoverflow.com/a/79430661/15167500) - StackOverflow

First, define the strength of the layers relative to each other (there are no two layers with the same strength). After that, we import the individual parts of TailwindCSS into the appropriate layer (but this is all handled by `@import "tailwindcss";`).

Starting from v4, your unlayered styles will be stronger than any TailwindCSS styles, as every TailwindCSS class has been placed into a separate layer. Therefore, it's also a good idea to place our default settings in one of the layers where we find it logically appropriate.

* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow

Unlayered (non-layered) styles are by default stronger than any styles placed in a layer. This is determined by CSS syntax, not by TailwindCSS. The following are useful for understanding how CSS specificity works:

* [`@layer` priority](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description) - MDN Docs
* [How to prevent TailwindCSS styles from overriding host-page styles and vice versa?](https://stackoverflow.com/a/79520459/15167500) - StackOverflow

Starting from v4, a new `@utility` CSS directive has been introduced in TailwindCSS. This replaces the classes we previously placed in `@layer components` and `@layer utilities`. But why is it beneficial to use? Well, with `@utility`, TailwindCSS can better determine where in the compiled CSS this should be placed. If we don't use `@utility` and instead add it manually, placing the class in the layer ourselves, it could lead to unexpected behavior.

* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Adding custom utilities](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) - TailwindCSS v3 to v4
* [TailwindCSS v4 how to can override only margin?](https://stackoverflow.com/a/79518140/15167500) - StackOverflow
* [TailwindCSS v4 custom breakpoint was not successfully applied](https://stackoverflow.com/a/79535531/15167500) - StackOverflow

## `@apply`

A long-existing TailwindCSS-specific directive that allows us to nest classes under other classes. This way, don't even need to write actual CSS code or variables in the CSS; it's enough to know the appropriate classes we want to apply:

* [`@apply` directive](https://tailwindcss.com/docs/functions-and-directives#apply-directive) - TailwindCSS v4 Docs

```css
.custom {
  @apply bg-red-800 text-white border-2;
}
```

It's important to note that starting from v4, when using the `@apply` (or `@variant`) directive within `<style>` blocks in Vue, Svelte, or Astro, the use of `@reference` is required.

* [`@reference` directive](https://tailwindcss.com/docs/functions-and-directives#reference-directive) - TailwindCSS v4 Docs

```html
<style>
@reference "../../app.css";

.custom {
  @apply bg-red-800 text-white border-2;
}
</style>
```

Although the official recommendations prefer the use of CSS variables and advise against excessive use of `@apply`:

* [Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"](https://stackoverflow.com/a/79449440/15167500) - StackOverflow
