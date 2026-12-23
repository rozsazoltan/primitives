# Stack Overflow Question 79689061 — Answers

- Question ID: 79689061
- Question title: Color overrides in theme.extend.colors not applying to aliased classes in config
- Question URL: https://stackoverflow.com/questions/79689061/color-overrides-in-theme-extend-colors-not-applying-to-aliased-classes-in-config
- Question author: cc3
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79689073
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79689061/color-overrides-in-theme-extend-colors-not-applying-to-aliased-classes-in-config/79689073#79689073
- Question author: cc3

### Answer Markdown

In the case of extend, there's no need for the line since you're extending the original colors anyway.

* [Extending the default theme](https://v3.tailwindcss.com/docs/theme#extending-the-default-theme) - TailwindCSS v3 Docs

```js
const colors = require("tailwindcss/colors");

module.exports = {
  theme: {
    extend: {
      colors: {
        // it's not needed
        ...colors, // keeping other Tailwind utility colors available
        cyan: {
          // it's not needed
          ...colors.cyan,
        },
      },
    },
  },
};
```

However, you're not actually overriding colors when assigning a new color to cyan.400. To override it, you need to replace the entire object.

```js
const colors = require("tailwindcss/colors");

colors.cyan['400'] = "#01C5D1"; // Set custom cyan.400 in colors

module.exports = {
  content: [
    "./app/views/**/*.{erb,html}",
  ],
  darkMode: "selector",
  theme: {
    extend: {
      colors: {
        cyan: {
          400: colors.cyan['400'], // Extend custom cyan.400
        },
        "button-primary-default-bg": {
          DEFAULT: colors.blue['600'],
          dark: colors.cyan['400'],
        },
      },
    },
  },
  plugins: [],
};
```

* [Tailwind Play](https://play.tailwindcss.com/XgMEndvHJQ?file=config)

But I wouldn't touch the colors object, only like this:

```js
const colors = require("tailwindcss/colors");

const custom_colors = {
  cyan: {
    400: "#01C5D1", // Set custom cyan.400 in colors
  }
};

module.exports = {
  content: [
    "./app/views/**/*.{erb,html}",
  ],
  darkMode: "selector",
  theme: {
    extend: {
      colors: {
        ...custom_colors, // Extend custom cyan.400
        "button-primary-default-bg": {
          DEFAULT: colors.blue['600'],
          dark: custom_colors.cyan['400'],
        },
      },
    },
  },
  plugins: [],
};
```

* [Tailwind Play](https://play.tailwindcss.com/OMhn5dpWS9?file=config)
