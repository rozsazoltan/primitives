# Stack Overflow Question 79585823 — Answers

- Question ID: 79585823
- Question title: How to migrate tailwind.config.ts with tw-colors from Tailwind CSS v3 to v4 in a Next.js 15 project?
- Question URL: https://stackoverflow.com/questions/79585823/how-to-migrate-tailwind-config-ts-with-tw-colors-from-tailwind-css-v3-to-v4-in-a
- Question author: Chandima Maduwantha
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79589028
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79585823/how-to-migrate-tailwind-config-ts-with-tw-colors-from-tailwind-css-v3-to-v4-in-a/79589028#79589028
- Question author: Chandima Maduwantha

### Answer Markdown

The official answer is: you can't. Even the maintainers of the plugin themselves left this recommendation at the top of the README:

> This plugin was originally designed for Tailwind CSS v3. With Tailwind v4's release, you may want to consider using Tailwind's built-in CSS configuration for managing multiple themes instead.

* [`tw-colors` - Warning for TailwindCSS v4](https://github.com/L-Blondy/tw-colors?tab=readme-ov-file#-tailwind-4-) - GitHub

Nevertheless, a beta version was recently made available, which needs to be installed via npm with a specific version tag:

* [`tw-colors` issue #52: TailwindCSS v4 Compatibility](https://github.com/L-Blondy/tw-colors/issues/52) - GitHub

```none
npm i -D tw-colors@4.0.0-beta.1
```

> I added Tailwind v4 support in version 4.0.0-beta.0, however due to the limited support for the js config file in tailwind 4 there are a few breaking changes:
> 
> * **data attributes** are no longer supported to set the theme
> * **default themes** are no longer supported
> * **default color opacity** is no longer supported in the config
> * **slash in className** is no longer supported

 * [Breaking changes due to TailwindCSS v4 limitations](https://github.com/L-Blondy/tw-colors/blob/master/CHANGELOG.md#breaking-changes-due-to-tailwind-4-limitations) - `tw-colors` v4 Changelog
* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs

**./src/css/global.css**
```css
@import 'tailwindcss';
@config "./../../tailwind.config.js"; /* relative path to config file */
```

**./tailwind.config.js**
```js
const { createThemes } = require('../dist/lib/index');
const tailwindColors = require('tailwindcss/colors');

/**
 * broken types
 * @type (typeof tailwindColors)['default']
 */
const colors = tailwindColors;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./**/*.{js,ts,jsx,tsx,html}'],

  plugins: [
    createThemes(
      {
        t1: {
          c1: 'rgb(255 0 0)',
        },
        t2: {
          c1: 'rgb(0 0 255)',
        },
        t3: {
          c1: 'purple',
        },
      },
      {
        defaultTheme: 't3',
        strict: false,
        produceThemeVariant: (themeName) => `theme-${themeName}`,
      },
    ),
    createThemes(
      ({ light, dark }) => ({
        light: light({
          primary: {
            DEFAULT: 'orange',
            100: 'red',
            200: 'blue',
            nested: {
              100: 'rgb(0 125 255)',
              200: colors.green[700], // oklch
            },
          },
          'with/slash': 'black',
        }),
        dark: dark({
          primary: {
            DEFAULT: 'red',
            100: 'lime',
            200: 'pink',
            nested: {
              100: 'rgb(125 255 125)',
              200: 'rgb(255 125 255)',
            },
          },
          'with/slash': 'grey',
        }),
      }),
      {
        produceThemeVariant: (themeName) => `theme-${themeName}`,
      },
    ),
  ],
};
```
