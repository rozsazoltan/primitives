# Stack Overflow Question 71105150 — Answers

- Question ID: 71105150
- Question title: Add Tailwind CSS classes manually without pre-declaration in HTML code
- Question URL: https://stackoverflow.com/questions/71105150/add-tailwind-css-classes-manually-without-pre-declaration-in-html-code
- Question author: LAURENZ LENÜSCH
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79868437
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71105150/add-tailwind-css-classes-manually-without-pre-declaration-in-html-code/79868437#79868437
- Question author: LAURENZ LENÜSCH

### Answer Markdown

### Case of fully meaningful class names

e.g.: `hidden`, `bg-sky-500`, `overflow-auto`, etc.

If you implement the class using JavaScript, then the class becomes part of the JS code. You need to configure Tailwind CSS to also scan the JS code for valid Tailwind CSS class names. In this way, it will detect the class name embedded in the JS and include it in the generated CSS.

##### TailwindCSS v4

By default, it comes with automatic source detection, which does this for you. It only ignores paths in `node_modules` and `.gitignore`. You can modify this afterward: use `@source` to add extra paths or `@source not` to disable them.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Automatic Source Detection from TailwindCSS v4 (instead of `content` property)](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

##### TailwindCSS v3

You need to manually declare the paths in the content property of `tailwind.config.js`. In a React.js project, it is recommended to include the `jsx` and `tsx` files as well, as suggested in the documentation:
* https://v3.tailwindcss.com/docs/guides/nextjs (There is no separate React.js guide, but the principle is the same.)

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Class names that cannot be clearly inferred

e.g.: `bg-{$js_var}`, `h-[calc(${$js_var}_+_10px)]`, etc.

Your question, therefore, does not concern fully defined class names—without an example, we cannot know exactly—but rather dynamic class names, where it is not immediately inferable even with human logic what you mean. For this reason, Tailwind CSS cannot interpret them as classes either.

* [How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML?](https://stackoverflow.com/q/79769249/15167500)

In these cases, the safelist not only doesn't help - it can actually do more harm. For example, declaring `bg-*`, `text-*`, `border-*`, etc. classes for every color is completely useless and wasteful: generation will be slow, the generated CSS will be large, and in most cases 50-80% of it will never be used. Instead, you should always rely on CSS variables and transfer the values of JS variables into CSS variables. I covered this in more detail in the previously linked answer.
