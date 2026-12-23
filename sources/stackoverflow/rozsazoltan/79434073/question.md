# Stack Overflow Question 79434073

- Question ID: 79434073
- Title: Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"
- URL: https://stackoverflow.com/questions/79434073/adding-tailwindcss-association-to-vue-svelte-astro-file-to-disable-cssunknowna
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to associate TailwindCSS syntax interpretation with `.vue` (or Svelte / Astro) files so that the VSCode doesn't show errors for TailwindCSS directives in the `<style>` section, which would otherwise work.

This issue affects any CSS module when its styles are placed inside a `<style>` or similar block in a `.vue` or other component file, rather than in a standalone `.css` file. If module CSS could be moved to a separate `.css` file (as in Angular), you could configure the official Tailwind CSS extension to treat that file extension as `tailwindcss`. This isn't possible with `.vue` files or other similar file types.

```html
<template>
...
</template>

<style scoped>
.my-element {
  @apply bg-red-500; /* Warning */
  /\
}
</style>
```

> css(unknownAtRules): Unknown at rule @apply

I don't want to disable error reporting. It's quite frustrating that I have to disable a useful feature just because I want to use two different interpreters in one extension, in this case, vue and tailwindcss.

I can't add the support to `files.associations` because I primarily want to treat `.vue` files as Vue interpretation. The interpretation of TailwindCSS directives is secondary.

I'm not interested in other workaround solutions, such as `lang='postcss'`, because that allows anything and doesn't provide hints for the individual directives.

I am using the TailwindCSS IntelliSense extension. Given its version, I don't expect 100% error-free functionality. I found a [`tailwindCSS.includeLanguages`](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#tailwindcssincludelanguages) setting in its documentation. I understand correctly (?) that with this, I can identify different file extensions as HTML, CSS, or JavaScript, so I can give a secondary association to the TailwindCSS extension for specific files?

```json
"tailwindCSS.includeLanguages": {
  "vue": "html",
},
```

For me, the warning still persists with this setting. If I am misunderstanding it, how can I make the TailwindCSS IntelliSense treat the Vue (or Svelte / Astro) file as HTML?
