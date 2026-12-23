# Stack Overflow Question 77769851 — Answers

- Question ID: 77769851
- Question title: NextJS - Most Tailwind classes work... but not all
- Question URL: https://stackoverflow.com/questions/77769851/nextjs-most-tailwind-classes-work-but-not-all
- Question author: Enrique Moreno Tent
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77769888
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77769851/nextjs-most-tailwind-classes-work-but-not-all/77769888#77769888
- Question author: Enrique Moreno Tent

### Answer Markdown

### Problem

Tailwind includes only the explicitly used and discoverable classes in your final CSS file. The reason behind this is to minimize the file size as much as possible.

Tailwind is unable to dynamically map classes that are not pre-defined in advance.

### Safelist in TailwindCSS v3

You can use a safelist to ensure that certain classes are always included in the final CSS code.

* [Safelisting classes](https://v3.tailwindcss.com/docs/content-configuration#safelisting-classes) - TailwindCSS v3 Docs
* [Using regular expressions](https://v3.tailwindcss.com/docs/content-configuration#using-regular-expressions) - TailwindCSS v3 Docs

**tailwind.config.js**
```js
export default {
  safelist: [
    // can list them individually
    'w-1/2',
    'w-1/3',
    // or can create a more comprehensive rule as well
    {
      pattern: /^w-1\/\d+$/, // The regex written by @Wongjn can be perfect
    },
  ],
}
```

### Safelist until TailwindCSS v4

> The `corePlugins`, `safelist` and `separator` options from the JavaScript-based config are **not supported in v4.0**.
> <hr>
>
> Source: [Use the `@config` directive to load a legacy JavaScript-based configuration](https://tailwindcss.com/docs/functions-and-directives#config-directive)

* [Safelist in Tailwindcss 4. Is it possible? Pattern + Variants?](https://stackoverflow.com/q/79323991/15167500) - StackOverflow
* [`tailwindlabs/tailwindcss` #15291: Safelist in v4](https://github.com/tailwindlabs/tailwindcss/discussions/15291) - GitHub
