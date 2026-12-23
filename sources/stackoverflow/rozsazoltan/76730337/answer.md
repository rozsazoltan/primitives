# Stack Overflow Question 76730337 — Answers

- Question ID: 76730337
- Question title: Is there a way to Tailwind styles from spilling over into other applications? (Isolating tailwind styles to component library)
- Question URL: https://stackoverflow.com/questions/76730337/is-there-a-way-to-tailwind-styles-from-spilling-over-into-other-applications-i
- Question author: Kassim
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79996307
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76730337/is-there-a-way-to-tailwind-styles-from-spilling-over-into-other-applications-i/79996307#79996307
- Question author: Kassim

### Answer Markdown

In Tailwind CSS, `prefix` lets you distinguish Tailwind utility classes from other custom CSS classes.

In v4, with CSS-first configuration, you can define prefix together with `@import "tailwindcss"`. Important: starting with v4, prefix is no longer a textual `tw-` prefix. It works as `tw:` variant instead. `tw` is only example prefix used in documentation by default.

* [Using prefix via Tailwind CSS v4](https://tailwindcss.com/docs/upgrade-guide#using-a-prefix)

```css
@import "tailwindcss" prefix(tw);
```

```html
<div class="tw:bg-red-500 tw:hover:bg-red-600 my-custom-class">
  <!-- ... -->
</div>
```

Tailwind CSS injects its own default styles into your project. This can interfere when you want complete separation, so disabling those default styles is often useful. Depends entirely on project and use case.

* [What is Preflight (base style) in Tailwind CSS](https://tailwindcss.com/docs/preflight)

For specific cases where you don't want Preflight styles:

* [Using prefix when disabling Preflight](https://tailwindcss.com/docs/preflight#disabling-preflight)

```css
/* You have to avoid this simplified import because it includes Preflight as well */
/* @import "tailwindcss" prefix(tw); */

/* Instead, use expanded form of import and omit Preflight */
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme) prefix(tw);
@import "tailwindcss/utilities.css" layer(utilities) prefix(tw);
```

```html
<div class="tw:bg-red-500 tw:hover:bg-red-600 my-custom-class">
  <!-- ... -->
</div>
```

In v3, this had to be configured in JavaScript like this:

* [v3 configuration for using prefix](https://v3.tailwindcss.com/docs/configuration#prefix)

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  prefix: 'tw-',
}
```

```html
<div class="tw-bg-red-500 hover:tw-bg-blue-500 my-custom-class">
  <!-- -->
</div>
```


Another examples:
* [Can use both Tailwind CSS and Bootstrap at the same time?](https://stackoverflow.com/a/79561845/15167500)
* [How to add tw- prefix to Tailwind CSS classes in a React Vite project with Tailwind CSS v4?](https://stackoverflow.com/a/79411170/15167500)
