# Stack Overflow Question 79399489 — Answers

- Question ID: 79399489
- Question title: Laravel Mix don't build with Tailwind v4
- Question URL: https://stackoverflow.com/questions/79399489/laravel-mix-dont-build-with-tailwind-v4
- Question author: Martin Paul
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79402893
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79399489/laravel-mix-dont-build-with-tailwind-v4/79402893#79402893
- Question author: Martin Paul

### Answer Markdown

The installation of TailwindCSS in v4 has been simplified compared to v3. There is no need to install PostCSS and Autoprefixer.

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4
* [Problem installing TailwindCSS after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [How to upgrade TailwindCSS?](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

### Deprecated preprocessors support

Simply put, TailwindCSS v4 removes the need for Sass and other preprocessors. The TailwindCSS v4 ecosystem can independently provide the functionality that these preprocessors offered.

* [Compatibility](https://tailwindcss.com/docs/compatibility#sass-less-and-stylus) - TailwindCSS v4 Docs
* [How to upgrade TailwindCSS?](https://stackoverflow.com/a/79403000/15167500) - StackOverflow

Specifically for Laravel Mix and/or Webpack, keep the following installation steps in mind.

### Installing Packages

You need to install TailwindCSS, its PostCSS plugin, and PostCSS itself.

In Webpack, you will configure the PostCSS processor to handle CSS files, which, thanks to the `@tailwindcss/postcss` package, will be processed using TailwindCSS. Additionally, you need to install the `postcss-loader` package to integrate Webpack with PostCSS.

* [Get started with Tailwind CSS with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs
* [How to use `postcss-loader`](https://webpack.js.org/loaders/postcss-loader) - Webpack v5 Docs
* [How to install Laravel Mix](https://laravel-mix.com/docs/6.0/installation) - Laravel Mix v6 Docs

```
# Required due to PostCSS and TailwindCSS
# - to "Configuration (Option: 1 / 2 / 3)"
npm install -D tailwindcss @tailwindcss/postcss postcss

# Required due to Webpack
# - to "Configuration (Option: 1 / 2 / 3)"
npm install -D postcss-loader

# Required due to Laravel Mix
# - to "Configuration (Option: 1)"
# Note: If you are using Webpack without Laravel Mix, then you can omit this.
npm install -D laravel-mix
```

### Configuration (Option: 1 with Laravel Mix)

If you are using Laravel Mix to load Webpack, you need to load the `laravel-mix` package and pass the `@tailwindcss/postcss` package through PostCSS. The Laravel Mix `.postCss()` function automatically uses the installed `postcss-loader` package.

**webpack.mix.js**
```js
const mix = require('laravel-mix');

mix.postCss('resources/css/main.css', 'public/css', [
  require('@tailwindcss/postcss'),
]);
```

### (or) Configuration (Option: 2 with only Webpack)

In the Webpack configuration file, you need to specify the files that should be processed with PostCSS. These files will be handled by `postcss-loader`. This is where you can provide custom settings for PostCSS and specify that it should use the `@tailwindcss/postcss` package.

**webpack.mix.js**
```js
module.exports = {
  module: {
    rules: [
      {
        test: /\.css$/, // only accept filenames with ends of `.css`
        use: [
          "style-loader",
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                plugins: [
                  [
                    "@tailwindcss/postcss",
                  ],
                ],
              },
            },
          },
        ],
      },
    ],
  },
};
```

**Note**: _`/\.css$/` enforces a strictly lowercase CSS match, while `/\.css$/i` with the `i` flag, uppercase variations (`.CSS`, `.Css`, etc.) are also accepted._

### (or) Configuration (Option: 3 with `postcss.config.js`)

If you don't want to include all PostCSS settings directly in the Webpack configuration, you can alternatively use postcss.config.js, as recommended in the documentation.

**postcss.config.js**
```js
module.exports = {
  plugins: [
    [
      "@tailwindcss/postcss",
    ],
  ],
};
```

**webpack.config.js**
```js
module.exports = {
  module: {
    rules: [
      {
        test: /\.css$/, // only accept filenames with ends of `.css`
        use: ["style-loader", "css-loader", "postcss-loader"],
      },
    ],
  },
};
```

**Note**: _`/\.css$/` enforces a strictly lowercase CSS match, while `/\.css$/i` with the `i` flag, uppercase variations (`.CSS`, `.Css`, etc.) are also accepted._

### TailwindCSS customization

From v4 onwards, `tailwind.config.js` is no longer required. TailwindCSS now recommends using the new CSS-first configuration by default. In your main CSS file, you only need to add a single line for it to work:

**main.css** (Your main CSS file.)
```css
@import "tailwindcss";
```

* [CSS-first configuration instead of `tailwind.config.js`](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Docs
* [Use `@config` directive to legacy JavaScript-config](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
