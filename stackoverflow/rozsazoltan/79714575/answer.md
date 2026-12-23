# Stack Overflow Question 79714575 — Answers

- Question ID: 79714575
- Question title: How can I insert a custom layer between TailwindCSS's default base, components and utilities layers?
- Question URL: https://stackoverflow.com/questions/79714575/how-can-i-insert-a-custom-layer-between-tailwindcsss-default-base-components-a
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79714576
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79714575/how-can-i-insert-a-custom-layer-between-tailwindcsss-default-base-components-a/79714576#79714576
- Question author: rozsazoltan

### Answer Markdown

### How to add custom layer

Instead of `@import "tailwindcss";`, use the shorthand it provides:
* [Preflight](https://tailwindcss.com/docs/preflight) - TailwindCSS v4 Docs
```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

You can customize this and insert new layers as needed.

**Solution CSS**
```css
@layer theme, base, custom, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

Now result will be:

**Generated CSS**
```css
@layer theme, base, custom, components, utilities;
```

### Alternative without custom layer

By the way, you can place your styles in the base layer too, right? Among all the base-level styles, the one added last will take precedence - so your custom code will always override `preflight.css`, assuming you load Preflight earlier.

```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);

@import "./mybase.css" layer(base);
```

or

```css
@import "tailwindcss";

@import "./mybase.css" layer(base);
```

For components, the components layer can be an excellent choice following the same logic - and it's still lower in priority than utilities, meaning TailwindCSS classes will override it.

```css
@import "tailwindcss";

@import "./mybase.css" layer(base);
@import "./mycomponents.css" layer(components);
```

or

```css
@import "tailwindcss";

@layer base {
  * {
    padding: 2px;
  }
}

@layer components {
  .btn {
    background-color: var(--color-sky-500);
  }
}
```
