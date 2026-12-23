# Stack Overflow Question 79554666 — Answers

- Question ID: 79554666
- Question title: Tailwind CSS v4 - Importing JSON colors into @theme variables
- Question URL: https://stackoverflow.com/questions/79554666/tailwind-css-v4-importing-json-colors-into-theme-variables
- Question author: Michel Merheb
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79554948
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79554666/tailwind-css-v4-importing-json-colors-into-theme-variables/79554948#79554948
- Question author: Michel Merheb

### Answer Markdown

As [AKX mentioned](https://stackoverflow.com/q/79554666/15167500#comment140298125_79554666) in the comment, you can write your own plugins. This way, you can write your plugin that declares colors in `@theme` from the JSON content.

**./src/tailwind/colors.js**
```js
const plugin = require('tailwindcss/plugin');
const fs = require('fs');
const path = require('path');

module.exports = plugin.withOptions(
  // Plugin options with default `path`
  ({
    path = './colors.json',
  } = {}) => {
    return function ({ addBase, theme, prefix }) {
      // Read the colors from the JSON file
      const colorsPath = path.resolve(__dirname, path);
      const colors = JSON.parse(fs.readFileSync(colorsPath, 'utf8'));

      // Loop through the colors and dynamically add them to the theme
      const colorNames = Object.keys(colors);
      
      // Extend the theme with the colors from the JSON file
      const colorTheme = colorNames.reduce((acc, colorName) => {
        acc[colorName] = colors[colorName];
        return acc;
      }, {});

      // Extend the theme with the colors
      theme.extend({
        colors: colorTheme,
      });
    };
  },
);
```

**./src/css/app.css**
```
@import "tailwindcss";

/* with default colors.json */
@plugin "./../tailwind/colors.js";
```

or

```
@import "tailwindcss";

/* with custom colors.json */
@plugin "./../tailwind/colors.js" {
  path: ./../custom/path/to/my_colors.json;
}
```

I may have gone a bit overboard, and you can now specify the JSON path individually, so if you need to load multiple JSON files, you just need to call the `@plugin` multiple times with different paths.

```
@import "tailwindcss";

@plugin "./../tailwind/colors.js" {
  path: ./../custom/path/to/my_colors.json;
}
@plugin "./../tailwind/colors.js" {
  path: ./../custom/path/to/another_colors.json;
}
```

## Answer 2 of 2

- Answer ID: 79554917
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79554666/tailwind-css-v4-importing-json-colors-into-theme-variables/79554917#79554917
- Question author: Michel Merheb

### Answer Markdown

Alternatively, the legacy JavaScript-based configuration is still available, so you don't have to rely on `@theme`.

**./src/css/app.css**
```css
@import "tailwindcss";

@config "./../../tailwind.config.js";
```

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide

In the JS configuration, you no longer need to declare the `content` property.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
