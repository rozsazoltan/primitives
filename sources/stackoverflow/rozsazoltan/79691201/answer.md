# Stack Overflow Question 79691201 — Answers

- Question ID: 79691201
- Question title: Is it possible to globally change colors in a Flowbite React application
- Question URL: https://stackoverflow.com/questions/79691201/is-it-possible-to-globally-change-colors-in-a-flowbite-react-application
- Question author: guest381
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79691207
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79691201/is-it-possible-to-globally-change-colors-in-a-flowbite-react-application/79691207#79691207
- Question author: guest381

### Answer Markdown

These are colors declared in TailwindCSS. You can override them locally by following the TailwindCSS configuration.

### TailwindCSS v4, using CSS-first configuration

* [Customize colors with v4](https://flowbite-react.com/docs/customize/colors#tailwind-css-v4) - Flowbite Docs
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
* [CSS-first configuration](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Blog
* [Customizing your theme](https://tailwindcss.com/docs/color#customizing-your-theme) - TailwindCSS v4 Docs

**index.css**
```css
@import "tailwindcss";

@theme {
  --color-primary-50: #f0f9ff;
  --color-primary-100: #e0f2fe;
  --color-primary-200: #bae6fd;
  --color-primary-300: #7dd3fc;
  --color-primary-400: #38bdf8;
  --color-primary-500: #0ea5e9;
  --color-primary-600: #0284c7;
  --color-primary-700: #0369a1;
  --color-primary-800: #075985;
  --color-primary-900: #0c4a6e;
}
```

### TailwindCSS v3, using legacy JS-based configuration

* [Customize colors with v3](https://flowbite-react.com/docs/customize/colors#tailwind-css-v3) - Flowbite Docs

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        // Override primary colors
        primary: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
      },
    },
  },
};
```
