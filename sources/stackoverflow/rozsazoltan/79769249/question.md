# Stack Overflow Question 79769249

- Question ID: 79769249
- Title: How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML?
- URL: https://stackoverflow.com/questions/79769249/how-do-you-reference-dynamic-classes-utilities-using-a-js-variable-and-pass-them
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm looking for a canonical answer for Tailwind CSS v3 with the finalized JIT engine, which can no longer be modified in v4. I'd like to reference colors using a CSS variable and use a syntax like this:

```html
<div class={`border-[${borderWidth}] text-${colorName}`}>...</div>
```

```js
const borderWidth = "4px";
const colorName = "sky-500";
```

I understand that I cannot do this directly, because the essence of JIT is that TailwindCSS looks at the source files and does not generate the necessary CSS at runtime, so it has no knowledge of the variable's runtime value when generating the CSS. How can I still reference utilities dynamically using a JS variable, in a way that applies the class in the class attribute according to TailwindCSS's intended approach?
