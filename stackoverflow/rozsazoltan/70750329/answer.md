# Stack Overflow Question 70750329 — Answers

- Question ID: 70750329
- Question title: Mix compile error when added `require('tailwindcss')` to webpack.config.js
- Question URL: https://stackoverflow.com/questions/70750329/mix-compile-error-when-added-requiretailwindcss-to-webpack-config-js
- Question author: Timothy Davis
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79808775
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70750329/mix-compile-error-when-added-requiretailwindcss-to-webpack-config-js/79808775#79808775
- Question author: Timothy Davis

### Answer Markdown

### TailwindCSS v4

Although the question still strongly refers to v3, it’s important to mention that npm install tailwindcss now installs v4. There have been many breaking changes in v4, for example:
* [What's breaking changes from v4](https://stackoverflow.com/a/79383884/15167500)
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)
* [New CSS-first configuration option in v4 (instead of `tailwind.config.js`)](https://stackoverflow.com/a/79383770/15167500)

For Webpack, you'll also need the new `@tailwindcss/postcss` package. The `postcss-import` and `autoprefixer` packages are no longer required. A `tailwind.config.js` file is no longer required; there's no need to run the `init` process, and that command is no longer valid.
* [How to install TailwindCSS v4 with Laravel Mix (Webpack)](https://tailwindcss.com/docs/installation/framework-guides/laravel/mix)
```none
npm uninstall postcss-import autoprefixer
npm install tailwindcss @tailwindcss/postcss postcss
```

**webpack.mix.js**
```js
mix
  .js("resources/js/app.js", "public/js")
  .postCss("resources/css/app.css", "public/css", [
    // IMPORTANT: use @tailwindcss/postcss instead of tailwindcss
    require("@tailwindcss/postcss"),
  ]);
```

**resources/css/app.css**
```css
@import 'tailwindcss';

@source '../../vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php';
@source '../../storage/framework/views/*.php';
@source '../**/*.blade.php';
@source '../**/*.js';
```

**Note**: _If you have a `tailwind.config.js` or `postcss.config.js` file, delete them - they're no longer needed._

### TailwindCSS v3

Solution mentioned by [David Yappeter](https://stackoverflow.com/q/70750329/15167500): For TailwindCSS v3, you need to create a `tailwind.config.js` file, which you can easily do using the `npx tailwindcss init` command.

It's important to note, however, that after January 2025, with the release of TailwindCSS v4, many breaking changes were introduced. If you wish to continue using v3, you’ll need a version-specific installation:
* [How to install TailwindCSS v3 with Laravel Mix (Webpack)](https://v3.tailwindcss.com/docs/guides/laravel#mix)
```none
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init
```

**webpack.mix.js**
```js
mix.js("resources/js/app.js", "public/js")
  .postCss("resources/css/app.css", "public/css", [
    require("tailwindcss"),
  ]);
```

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./resources/**/*.blade.php",
    "./resources/**/*.js",
    "./resources/**/*.vue",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**resources/css/app.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
