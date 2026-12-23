# Stack Overflow Question 71648391 — Answers

- Question ID: 71648391
- Question title: duplicate "Unknown at rule @apply css(unknownAtRules)" errors in Vue.js project
- Question URL: https://stackoverflow.com/questions/71648391/duplicate-unknown-at-rule-apply-cssunknownatrules-errors-in-vue-js-project
- Question author: Muhammad Mahmoud
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 80015246
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71648391/duplicate-unknown-at-rule-apply-cssunknownatrules-errors-in-vue-js-project/80015246#80015246
- Question author: Muhammad Mahmoud

### Answer Markdown

When I need Tailwind CSS directives, I usually add `lang="tailwindcss"` to scoped `<style>` blocks, which clears errors.
* [Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"](https://stackoverflow.com/a/79689918/15167500)

```html
<!--
Source - https://stackoverflow.com/a/79689918
Posted by rozsazoltan, modified by community. See post 'Timeline' for change history
Retrieved 2026-11-06, License - CC BY-SA 4.0
-->

<template>
...
</template>

<style lang="tailwindcss" scoped>
.my-element {
  @apply bg-red-500;
}
</style>
```

|Scoped style|With `lang="tailwindcss"`|
|---|---|
|[![vuejs scoped style with warning when using @apply][1]][1]|[![hide @apply warning in vuejs scoped style via lang="tailwindcss"][2]][2]|

Remember, starting with Tailwind CSS v4, you need to use `@reference` in CSS modules and scoped styles to access Tailwind CSS defaults or project-specific configuration.
* [How to use @apply in Tailwind v4?](https://stackoverflow.com/a/79743713/15167500)
* [How do I use tailwindcss `@apply` directive inside a svelte component <style>](https://stackoverflow.com/a/79545120/15167500)
* [Use Vite aliases with TailwindCSS `@reference` directive](https://stackoverflow.com/q/79679236/15167500)

I also recommend associating CSS files with official Tailwind CSS extension in workspace settings. Unfortunately, this doesn't work properly with scoped styles in Vue files.
* [Tailwind CSS v4 - Unknown at rule `@plugin`, `@custom-variant`, `@theme`, `@utility`, `@variant`, `@apply`, `@source`, `@reference` in global.css](https://stackoverflow.com/q/79513015/15167500)


  [1]: https://i.sstatic.net/ZjRhDOmS.png
  [2]: https://i.sstatic.net/pBDBhWhf.png

## Answer 2 of 2

- Answer ID: 79545124
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71648391/duplicate-unknown-at-rule-apply-cssunknownatrules-errors-in-vue-js-project/79545124#79545124
- Question author: Muhammad Mahmoud

### Answer Markdown

Although the question itself is interesting as to why VSCode can't be forced to do this, while the code itself runs perfectly with Vue + TailwindCSS, using TailwindCSS features inside styles in various Vue files might be convenient for hobby projects or projects with a few components.

However, this results in more separatelly run for each <style>, which makes things less efficient. Therefore, it's better to consider @adamwathan's suggestions and look for alternatives, avoiding the use of TailwindCSS features inside <style> in Vue and other files.

```html
<template>
...
</template>

<style scoped>
.my-element {
  background-color: var(--bg-red-500);
}
</style>
```

Since you avoid using it primarily for performance reasons, the issue raised in the question is no longer relevant.

> A ton of confusion amongst Tailwind users comes from not realizing
> that if you are using CSS modules, or <style> blocks in
> Vue/Svelte/Astro, your CSS pipeline separately for every single one of
> those blocks.
> 
> 50 Vue components using <style> means Tailwind runs 50 separate times.
> <hr>
>
> Source: [@adamwathan](https://x.com/adamwathan/status/1890404835888910467)

> For the best build performance, don't use Tailwind features in CSS
> modules or Vue/Svelte/Astro <style> blocks, just rely on CSS
> variables.
> 
> ```html
> <template>
>   <div>
>     <h1>Hello world!</h1>
>     <p>Lorem ipsum dolor sit amet ...</p>
>   </div>
> </template>
> 
> <style>
>   div {
>     background-color: var(--color-blue-500);
>   }
>   h1 {
>     font-size: var(--text-3xl);
>     line-height: var(--text-3xl--line-height);
>     font-weight: var(--font-weight-bold);
>     margin-bottom: calc(2 * var(--spacing));
>   }
> </style>
> ```
> <hr>
>
> Source: [@adamwathan](https://x.com/adamwathan/status/1890405698153972130)

> Or even better, just use the classes in your markup like you're supposed to
> 
> ```html
> <template>
>   <div class="bg-blue-500">
>     <h1 class="mb-2 text-3xl font-bold">Hello world!</h1>
>     <p>Lorem ipsum dolor sit amet ...</p>
>   </div>
> </template>
> ```
> <hr>
>
> Source: [@adamwathan](https://x.com/adamwathan/status/1890406016291938701)

> The same thing happens by the way by just importing multiple CSS files in JS. Don't do that — import them all into one CSS file and load that one file in JS instead.
> <hr>
>
> Source: [@adamwathan](https://x.com/adamwathan/status/1890406873586622932)
