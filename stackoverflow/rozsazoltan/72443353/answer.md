# Stack Overflow Question 72443353 — Answers

- Question ID: 72443353
- Question title: How do I use tailwindcss @apply directive inside a svelte component <style>
- Question URL: https://stackoverflow.com/questions/72443353/how-do-i-use-tailwindcss-apply-directive-inside-a-svelte-component-style
- Question author: Nikolay Dyankov
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79545120
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72443353/how-do-i-use-tailwindcss-apply-directive-inside-a-svelte-component-style/79545120#79545120
- Question author: Nikolay Dyankov

### Answer Markdown

Although [the answer](https://stackoverflow.com/a/79454953/15167500) might be correct in declaring TailwindCSS in every component by `@import "tailwindcss";` (**not recommended**), I believe it's better to declare TailwindCSS globally just once. 

With multiple `@import "tailwindcss";` statements, you're initializing TailwindCSS many times, which is not very efficient. Instead, initialize it once and reuse it through the `@reference` directive.

**./src/css/global.css**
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

**./src/components/component.svelte**
```html
<style lang="postcss">
@reference "./../css/global.css";
    
.list {
  @apply p-2;
}
</style>
```

> If you're just using the default theme with no customizations, you can import `tailwindcss` directly without **global.css' customizations**:

**./src/components/component.svelte**
```html
<style lang="postcss">
@reference "tailwindcss";
    
.list {
  @apply p-2;
}
</style>
```

* [`@reference` directive](https://tailwindcss.com/docs/functions-and-directives#reference-directive) - TailwindCSS v4 Docs
