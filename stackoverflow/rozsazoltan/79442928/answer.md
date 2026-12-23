# Stack Overflow Question 79442928 — Answers

- Question ID: 79442928
- Question title: Tailwind purging styles which are being used
- Question URL: https://stackoverflow.com/questions/79442928/tailwind-purging-styles-which-are-being-used
- Question author: Divyansh Kumar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79442935
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79442928/tailwind-purging-styles-which-are-being-used/79442935#79442935
- Question author: Divyansh Kumar

### Answer Markdown

The `bg-black-500` class does not exist by default, but can found `bg-black`. This could cause issues during the compilation.

Either add a custom color, or review the available default color palette.

* [Default Color Palette: `slate`, `gray`, `zinc`, `neutral`, `stone`, ...](https://v3.tailwindcss.com/docs/customizing-colors#default-color-palette) - TailwindCSS v3 Docs
* [Adding additional colors](https://v3.tailwindcss.com/docs/customizing-colors#adding-additional-colors) - TailwindCSS v3 Docs

You can only add existing classes to the safelist; otherwise, it cannot "retain" non-existing class names, as they never existed in the first place.

```js
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  safelist: [
    'bg-black-500',
    'bg-red-500',
    'bg-green-500',
  ],
  theme: {
    extend: {
      colors: {
        black: {
          400: '#444',
          500: '#555',
          // etc.
        },
      },
    },
  },
  plugins: [],
}
```
