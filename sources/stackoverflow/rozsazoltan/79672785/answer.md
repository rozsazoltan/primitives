# Stack Overflow Question 79672785 — Answers

- Question ID: 79672785
- Question title: Angular project renders same primeng's timeline card components twice in Angular version 19.2.15
- Question URL: https://stackoverflow.com/questions/79672785/angular-project-renders-same-primengs-timeline-card-components-twice-in-angular
- Question author: WastedxBusted
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79672994
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79672785/angular-project-renders-same-primengs-timeline-card-components-twice-in-angular/79672994#79672994
- Question author: WastedxBusted

### Answer Markdown

**Note**: _This may not be a complete answer to the question._

I was primarily focused on the error message.

> [WARNING] Deprecation [plugin angular-sass]
> 
>     src/styles.scss:9:10:
>       9 │   @import "tailwindcss";

### `@import` in SCSS

Deprecated in Sass: https://sass-lang.com/blog/import-is-deprecated/

> Back in 2019, we released the Sass module system, adding new `@use` and `@forward` rules to the language that were designed to replace `@import` and make stylesheets more maintainable and less error-prone. We can now announce that `@import` is officially deprecated as of Dart Sass 1.80.0.

### `@import` in native CSS

In CSS, `@import` must appear at the very top of the file, before any other rules. As a result, it cannot be nested inside CSS selectors or placed inside a `@layer` block.

* [`@import` CSS at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@import) - MDN Docs
* [`@import`](https://tailwindcss.com/docs/functions-and-directives#import-directive) - TailwindCSS v4 Docs

**Incorrect**
```css
@layer tailwind {
  @import "tailwindcss";
}
```

**Correct**
```css
@import "tailwindcss";
```

Alternatively, TailwindCSS allows importing its layers more explicitly and granularly:

* [Base Imports](https://tailwindcss.com/docs/preflight#overview) - TailwindCSS v4 Docs

```css
@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

In this case, the order of the layers matters. So if you want to customize the original layer names for some reason, you could do:

```css
@layer tw-theme, tw-base, tw-components, tw-utilities;
@import "tailwindcss/theme.css" layer(tw-theme);
@import "tailwindcss/preflight.css" layer(tw-base);
@import "tailwindcss/utilities.css" layer(tw-utilities);
```

This approach gives you full control over naming and layering order.

### SCSS with TailwindCSS v4

TailwindCSS v4 officially does not support Less, Stylus, or Sass preprocessors, so compatibility issues with them will not be a priority going forward.

* [Deprecated: preprocessors support](https://stackoverflow.com/a/79413059/15167500) - StackOverflow
* [How to use SCSS with Tailwind CSS?](https://stackoverflow.com/a/79413082/15167500) - StackOverflow

For a quick SCSS-compatible solution, use TailwindCSS v3 instead.

* [Install TailwindCSS v3 with Angular and SCSS](https://v3.tailwindcss.com/docs/guides/angular) - TailwindCSS v3 Docs

To use v4, it's better to drop SCSS altogether.

* [Install TailwindCSS v4 with Angular without SCSS](https://tailwindcss.com/docs/installation/framework-guides/angular) - TailwindCSS v4 Docs

### Alternative

You can load TailwindCSS in a completely separate `tailwind.css` file and include it in your project independently of SCSS. This way, your project builds with two different engines in parallel.

* [Install TailwindCSS v4 with PostCSS in Angular 15](https://stackoverflow.com/a/79633319/15167500) - StackOverflow

Alternatively, you can add Tailwind directly to SCSS via `@use` in a `tailwind.scss` file, but this approach is more unstable than correct.
