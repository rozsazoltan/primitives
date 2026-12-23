# Stack Overflow Question 78636061 — Answers

- Question ID: 78636061
- Question title: tailwind using in-between classes
- Question URL: https://stackoverflow.com/questions/78636061/tailwind-using-in-between-classes
- Question author: Sanath
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 78636580
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78636061/tailwind-using-in-between-classes/78636580#78636580
- Question author: Sanath

### Answer Markdown

The values increase by `0.25rem` in a regular pattern. If we write a function in the tailwind.config.js file that provides the appropriate rem for each height from 1 to 96, you can declare these by default as well. If you increase the value from 96, you can further extend the default list.

**tailwind.config.js**
```js
export default {
  theme: {
    extend: {
      height: () => {
        let heights = {};
        for (let i = 1; i <= 96; i++) {
          heights[i] = `${i * 0.25}rem`;
        }
        return heights;
      },
    },
  },
};
```

* [`height`](https://tailwindcss.com/docs/height) - TailwindCSS Docs
* [Can use functions in the Tailwind configuration settings](https://tailwindcss.com/docs/theme#referencing-other-values) - TailwindCSS Docs

## Answer 2 of 2

- Answer ID: 79710493
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78636061/tailwind-using-in-between-classes/79710493#79710493
- Question author: Sanath

### Answer Markdown

From TailwindCSS v4, functional utilities are available, which would allow you to write it like this:
```css
@utility h-* {
  height: calc(--value(integer) * 0.25rem);
}
```

* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive)
* [Functional utilities](https://tailwindcss.com/docs/adding-custom-styles#functional-utilities)

However, by default, it is already written using `--spacing` like this:
```css
@utility h-* {
  /* alias: --spacing(--value(integer)) - see docs for more info */
  height: calc(--value(integer) * var(--spacing));
}
```

* [`--spacing()` function](https://tailwindcss.com/docs/functions-and-directives#spacing-function)
* [Sizing: `height`](https://tailwindcss.com/docs/height)

So, you only need to set `--spacing` to the appropriate value (default value: `0.25rem`).

```css
@theme {
  --spacing: 0.5rem;
}
```

* [Customizing your theme: `height`](https://tailwindcss.com/docs/height#customizing-your-theme)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4.1.3"></script>
    <style type="text/tailwindcss">
    @theme {
      --spacing: 0.15rem;
    }
    </style>

    <div class="flex">
      <div class="h-43 w-53 bg-sky-100"></div>
      <div class="h-44 w-54 bg-sky-200"></div>
      <div class="h-45 w-55 bg-sky-300"></div>
    </div>

<!-- end snippet -->
