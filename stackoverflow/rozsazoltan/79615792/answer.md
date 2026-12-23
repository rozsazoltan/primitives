# Stack Overflow Question 79615792 — Answers

- Question ID: 79615792
- Question title: Make TailwindCSS V4 not ignore CSS files
- Question URL: https://stackoverflow.com/questions/79615792/make-tailwindcss-v4-not-ignore-css-files
- Question author: Lvasche
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79615795
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79615792/make-tailwindcss-v4-not-ignore-css-files/79615795#79615795
- Question author: Lvasche

### Answer Markdown

You can use TailwindCSS directives only in the global CSS file. If you want to use them in other modules or locations, you need to add an `@reference` directive at the top of the file pointing to the main global.css:

* [`@reference` directive](https://tailwindcss.com/docs/functions-and-directives#reference-directive) - TailwindCSS v4 Docs

```css
@reference "./global.css";

.main {
   @apply w-full h-full bg-slate-700;
}
```

If you don't need the custom `@theme` declarations from your own global.css and only want access to the default TailwindCSS classes, then simply use:
```css
@reference "tailwindcss";

.main {
   @apply w-full h-full bg-slate-700;
}
```

Related:
* [Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"](https://stackoverflow.com/a/79449440/15167500) - StackOverflow
* ["just rely on CSS variables"](https://x.com/adamwathan/status/1890405698153972130) - X post from @adamwathan
* ["just use the classes in your markup"](https://x.com/adamwathan/status/1890406016291938701) - X post from @adamwathan
