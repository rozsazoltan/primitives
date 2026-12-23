# Stack Overflow Question 79554666

- Question ID: 79554666
- Title: Tailwind CSS v4 - Importing JSON colors into @theme variables
- URL: https://stackoverflow.com/questions/79554666/tailwind-css-v4-importing-json-colors-into-theme-variables
- Question author: Michel Merheb
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm migrating from Tailwind CSS v3 to v4, and I've hit a roadblock with custom colors. In v3, I was able to import a JSON file with color values directly into my `tailwind.config.js`:

```js
const colors = require('./colors.json');

module.exports = {
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
        tertiary: colors.tertiary,
      }
    }
  }
  // ...other config
}
```

In Tailwind CSS v4, the configuration has changed to use CSS variables in the `@theme` section of a CSS file.

In my project, these colors are fetched from an API endpoint, which is why I need to keep them in a JSON format that can be updated dynamically. I need a way to import my `colors.json` into the CSS file that contains my `@theme` declarations.

So my question is, how can I import dynamic color values from a JSON file into Tailwind CSS v4's `@theme` section?
