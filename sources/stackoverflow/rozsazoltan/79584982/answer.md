# Stack Overflow Question 79584982 — Answers

- Question ID: 79584982
- Question title: How to correctly configure tailwindcss with nuxt3 and apply styles to content?
- Question URL: https://stackoverflow.com/questions/79584982/how-to-correctly-configure-tailwindcss-with-nuxt3-and-apply-styles-to-content
- Question author: thiebo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79592848
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79584982/how-to-correctly-configure-tailwindcss-with-nuxt3-and-apply-styles-to-content/79592848#79592848
- Question author: thiebo

### Answer Markdown

### Using TailwindCSS directives in Vue/Svelte/Astro and other external CSS

Starting from TailwindCSS v4, TailwindCSS directives no longer work within separate `<style>` components. To make them work, a new TailwindCSS instance must be implemented using the `@reference` directive.

* [`@reference` directive](https://tailwindcss.com/docs/functions-and-directives#reference-directive) - TailwindCSS v4 Docs
* [Using `@apply` with Vue, Svelte, or CSS modules](https://tailwindcss.com/docs/upgrade-guide#using-apply-with-vue-svelte-or-css-modules) - TailwindCSS v4 Docs

If you need to use your own TailwindCSS configuration within the `<style>` attribute, you must reference your `main.css` file using a relative path, like this:

**./assets/css/main.css**
```css
@import "tailwindcss";
```

**./pages/blog/custom-slug-here.vue**
```html
<script setup>
// ...
</script>

<template>
  ...
</template>

<style scoped>
@reference "./../../assets/css/main.css";

main {
  @apply pt-7 px-5;
}

main :deep(h1) {
  @apply text-green-600;
}
</style>
```

If access to the default TailwindCSS classes is sufficient, you can simply reference `tailwindcss` (in this case, however, the rules declared in your own `main.css` will not be valid or usable within the `<style>` tag).

**./assets/css/main.css**
```css
@import "tailwindcss";
```

**./pages/blog/custom-slug-here.vue**
```html
<script setup>
// ...
</script>

<template>
  ...
</template>

<style scoped>
@reference "tailwindcss";

main {
  @apply pt-7 px-5;
}

main :deep(h1) {
  @apply text-green-600;
}
</style>
```

### What's `@apply` alternatives in external modules?

Although the previous section already answered the question, I'll leave this earlier note here as a helpful mention regarding the use of the `@apply` directive in external modules. It also covers what alternatives you can turn to if you don't want to use the `@reference` directive in every single external module.

* [Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"](https://stackoverflow.com/a/79449440/15167500) - StackOverflow

> However, this results in more separatelly run for each `<style>`, which makes things less efficient. Therefore, it's better to consider @adamwathan's suggestions and look for alternatives, avoiding the use of TailwindCSS features inside `<style>` in Vue (or Svelte / Astro) and other files.
> 
> ```html
> <template>
> ...
> </template>
> 
> <style scoped>
> .my-element {
>   background-color: var(--bg-red-500);
> }
> </style>
> ```

* ["just rely on CSS variables"](https://x.com/adamwathan/status/1890405698153972130)
* ["just use the classes in your markup"](https://x.com/adamwathan/status/1890406016291938701)
