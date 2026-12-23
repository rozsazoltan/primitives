# Stack Overflow Question 79545831 — Answers

- Question ID: 79545831
- Question title: Tailwind is not getting applied to individual components
- Question URL: https://stackoverflow.com/questions/79545831/tailwind-is-not-getting-applied-to-individual-components
- Question author: Sainath Shetty
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79545886
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79545831/tailwind-is-not-getting-applied-to-individual-components/79545886#79545886
- Question author: Sainath Shetty

### Answer Markdown

### TailwindCSS v4

Starting from January 2025, with the release of TailwindCSS v4, running npm install tailwindcss will install the new v4 instead of v3. This is important because v4 comes with several breaking changes.

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

> ### Removed @tailwind directives
> In v4 you import Tailwind using a regular CSS `@import` statement, not using the `@tailwind` directives you used in v3:
> 
> **Not supported from v4**
> ```css
> @tailwind base;
> @tailwind components;
> @tailwind utilities;
> ```
>
> **Supported from v4**
> ```css
> @import "tailwindcss";
> ```

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide#removed-tailwind-directives) - TalwindCSS v3 to v4
* [Problem with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow - related to v4 upgrade
* [Unable to upgrade Tailwind CSS v3 to v4](https://stackoverflow.com/a/79391651/15167500) - StackOverflow - related to v4 upgrade
* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500) - StackOverflow - related to v4 upgrade
* [Change TailwindCSS default theme with Vite](https://stackoverflow.com/a/79407141/15167500) - StackOverflow - related to v4 upgrade

### TailwindCSS v3

If you still want to use v3, install it with a specific version:
```none
npm install tailwindcss@3
```

## Answer 2 of 2

- Answer ID: 79545877
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79545831/tailwind-is-not-getting-applied-to-individual-components/79545877#79545877
- Question author: Sainath Shetty

### Answer Markdown

If you want to use `@apply` in a separate component, you first need to reference the global `app.css` using the `@reference` directive like this:

**./src/css/app.css**
```css
@import "tailwindcss";

@theme {
  
}
```

* [Using @apply with Vue, Svelte, or CSS modules](https://tailwindcss.com/docs/upgrade-guide#using-apply-with-vue-svelte-or-css-modules) - TailwindCSS v4 Docs

After that, TailwindCSS v4's CSS-first configuration provides a `@reference` directive, which allows us to integrate TailwindCSS functionality into the scoped styles of each extra Vue, Svelte, and other components.

> If you want to use `@apply` or `@variant` **in the `<style>` block of a Vue or Svelte component, or within CSS modules**, you will need to import your theme variables, custom utilities, and custom variants to make those values available in that context.
> 
> To do this without duplicating any CSS in your output, use the @reference directive to import your main stylesheet for reference without actually including the styles:

**./src/components/component.jsx**
```html
<style>
@reference "./../css/app.css";
    
h1 {
  @apply text-2xl font-bold text-red-500;
}
</style>
```

> If you're just using the default theme with no customizations, you can import `tailwindcss` directly without **app.css' customizations**:

**./src/components/component.jsx**
```html
<style>
@reference "tailwindcss";
    
h1 {
  @apply text-2xl font-bold text-red-500;
}
</style>
```

* [`@reference` directive](https://tailwindcss.com/docs/functions-and-directives#reference-directive) - TailwindCSS v4 Docs
