# Stack Overflow Question 79434073 — Answers

- Question ID: 79434073
- Question title: Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"
- Question URL: https://stackoverflow.com/questions/79434073/adding-tailwindcss-association-to-vue-svelte-astro-file-to-disable-cssunknowna
- Question author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79689918
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79434073/adding-tailwindcss-association-to-vue-svelte-astro-file-to-disable-cssunknowna/79689918#79689918
- Question author: rozsazoltan

### Answer Markdown

By using the official TailwindCSS IntelliSense extension and setting the `lang` attribute to `tailwindcss`, the error messages disappear and hints appear while typing.

* [Tailwind CSS v4 - Unknown at rule @plugin, @custom-variant, @theme, @utility, @variant in global.css](https://stackoverflow.com/a/79513027/15167500)
* [Displaying color boxes next to the TailwindCSS class names indicating the color, anywhere such as in class or className attributes](https://stackoverflow.com/a/79561483/15167500)

You don't even need to identify the Vue file as HTML for this to work.

```html
<template>
...
</template>

<style lang="tailwindcss" scoped>
.my-element {
  @apply bg-red-500;
}
</style>
```

**Note**: _I'm not convinced about when the modification was introduced._

## Answer 2 of 2

- Answer ID: 79449440
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79434073/adding-tailwindcss-association-to-vue-svelte-astro-file-to-disable-cssunknowna/79449440#79449440
- Question author: rozsazoltan

### Answer Markdown

On the way to the correct answer, it's worth first clarifying the reason for the existence of `@apply` and what the main criticism against it is:

> Confession: The `apply` feature in Tailwind basically only exists to trick people who are put off by long lists of classes into trying the framework.
> 
> You should almost never use it 😬
> 
> Reuse your utility-littered HTML instead.
> <hr>
>
> Source: [@adamwathan](https://twitter.com/adamwathan/status/1226511611592085504), [#2](https://twitter.com/adamwathan/status/1559250403547652097), [#3](https://x.com/adamwathan/status/1890406016291938701)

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

> Basically, it's a fallback for when you can't do things the "proper" Tailwind way. But people tend to abuse it by simply writing CSS the way they always did (component classes in a separate CSS file). They can't get over the fact that Tailwind produces "messy" markup, so they retreat to their CSS file.
>
> Source: [Moni](https://discord.com/channels/486935104384532500/486935104384532502/1417849865924247552)


> That's the point of Tailwind - to style your elements on your elements, not in a CSS file.
>
> `@apply` is a stopgap and shouldn't be used more than once or twice per project.
> <hr>
>
> Source: [Moni](https://discord.com/channels/486935104384532500/1377282535112839189/1378706208650952764)

So whenever possible, this should be avoided. For example, use Tailwind in the traditional way, with utilities in the HTML class attribute. Having many class names is not a problem. Especially with JS frameworks, it's easy to declare a component just once and then reuse it, so there's no code duplication.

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

But performance-related reasons can also be cited to argue against its use:

> A ton of confusion amongst Tailwind users comes from not realizing
> that if you are using CSS modules, or `<style>` blocks in
> Vue/Svelte/Astro, your CSS pipeline separately for every single one of
> those blocks.
> 
> 50 Vue components using `<style>` means Tailwind runs 50 separate times.
> <hr>
>
> Source: [@adamwathan](https://x.com/adamwathan/status/1890404835888910467)

But if it is still needed, even here it's better to rely on global variables, which Tailwind CSS generates for every value declared in `@theme`:

* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)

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

But in the case of Tailwind CSS, to avoid duplication, it's better to do these in central CSS and then only use that in the local component. This results in much less duplication in the final CSS compared to creating separate CSS per component. Component-specific separated styles generate larger CSS, and although you load it in parts, in many cases you may load the same styling 2x, 3x, or multiple times, which is not very efficient.

> The same thing happens by the way by just importing multiple CSS files in JS. Don't do that — import them all into one CSS file and load that one file in JS instead.
> <hr>
>
> Source: [@adamwathan](https://x.com/adamwathan/status/1890406873586622932)

### Conclusion

The use of `@apply` is not recommended for performance and increased production size reasons in separated `<style>` blocks or CSS modules. If you still need module CSS, reference CSS variables instead of class names to reduce the final size. But it's better to centralize all styling - even if this increases the size of the centralized CSS, it will still be smaller than having many fragmented duplicates.

If you avoid using `@apply`, the error mentioned in the question cannot occur.

I recommend using utilities more frequently in the HTML. The primary goal of Tailwind CSS is to minimize writing CSS code and creating custom CSS classes, so `.header { ... }` or other styling has little purpose with Tailwind CSS - it simply goes against the goal: using pre-made utility classes.

> Essentially if you ever find yourself doing something like:
> ```css
> .btn {
>   @apply px-4 py-2 rounded bg-blue-500 text-white;
> }
> ```
> 
> Stop, slap yourself hard, once, and make a `<Button>` component instead:
> ```html
> <button class="px-4 py-2 rounded bg-blue-500 text-white">
>   <slot/>
> </button>
> ```
> 
> Source: [Moni](https://discord.com/channels/486935104384532500/486935104384532502/1417851311113764954)

### Third-party example

But to give you a more detailed example, here is GitLab's own analysis of why maintaining CSS (even together with Sass) is costly, why utilities are beneficial, and why development speeds up when they reduce the weight of CSS and rely on global styles:

* [`gitlab-org/frontend` RFC issue #107 - Change: CSS utils library to Tailwind CSS](https://gitlab.com/gitlab-org/frontend/rfcs/-/issues/107)
