# Stack Overflow Question 71592228 — Answers

- Question ID: 71592228
- Question title: How can I convert CSS rules into Tailwind classes?
- Question URL: https://stackoverflow.com/questions/71592228/how-can-i-convert-css-rules-into-tailwind-classes
- Question author: user15444752
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79275404
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71592228/how-can-i-convert-css-rules-into-tailwind-classes/79275404#79275404
- Question author: user15444752

### Answer Markdown

Specifically, in a CSS file, you can assign Tailwind classes to each other using the [`@apply`]() directive.

* [Extracting classes with `@apply`](https://tailwindcss.com/docs/reusing-styles#extracting-classes-with-apply) - TailwindCSS Docs

```css
button {
  @apply flex flex-row items-center absolute w-[227px] h-10 shadow-[0px_4px_12px_rgba(157,84,81,0.44)] px-4 py-2.5 rounded-[10px];
  background: #e30513;
}
```

You can also look for a transformation tool. I'd like to highlight just one, simply because it's open-source: 

* [transform.tools](https://transform.tools/css-to-tailwind) - ready-to-use website
* [ritz078/transform](https://github.com/ritz078/transform) - GitHub

Many types of converters have been created within a large project. In my opinion, they can effectively speed up this kind of work. However, it might still be worth creating custom template settings and simplifying the code.

[![example transform result][1]][1]

  [1]: https://i.sstatic.net/4aKyW2iL.png
