# Stack Overflow Question 79584982

- Question ID: 79584982
- Title: How to correctly configure tailwindcss with nuxt3 and apply styles to content?
- URL: https://stackoverflow.com/questions/79584982/how-to-correctly-configure-tailwindcss-with-nuxt3-and-apply-styles-to-content
- Question author: thiebo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have installed TailwindCSS v4 in a Nuxt.js project following this:

* https://tailwindcss.com/docs/installation/framework-guides/nuxt

And added `nuxt-content` which works fine. But I'm struggling to style the pages that come from the markdown files. I tried: 

**content/blog/test.md**
```md
# La fin du mois
::p{.text-sky-700}
Difficult end of the month.
::
```

Which doesn't work. I tried using the `@apply` directive TailwindCSS provided like so:

**pages/blog/[...slug].vue**
```html
<script setup>
const slug = useRoute().params.slug
const { data: post } = await useAsyncData(`blog-${slug}`, () => {
  return queryCollection('content').path(`/blog/${slug}`).first()
})
</script>

<template>
  <main>
    <ContentRenderer :value="post" />
  </main>
</template>

<style scoped>
main {
  @apply pt-7 px-5;
}

main :deep(h1) {
  @apply text-green-600;
}

</style>
```

This causes a fatal error: 
> [plugin:@tailwindcss/vite:generate:serve] Cannot apply unknown utility class: pt-7

However, when I move the `@apply` rules to `assets/css/main.css` it works:
```css
@import "tailwindcss";

main {
  @apply pt-7 px-5;
}

main h1 {
  @apply text-green-600;
}

main p {
  @apply italic;
}
```

This however is not the best solution as styles will be applied globally. I can't find where and how to configure TailwindCSS with Nuxt.js v3.
