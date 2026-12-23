# Stack Overflow Question 79882631 — Answers

- Question ID: 79882631
- Question title: How can TailwindCSS be installed and used in Webpack without PostCSS?
- Question URL: https://stackoverflow.com/questions/79882631/how-can-tailwindcss-be-installed-and-used-in-webpack-without-postcss
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79882632
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79882631/how-can-tailwindcss-be-installed-and-used-in-webpack-without-postcss/79882632#79882632
- Question author: rozsazoltan

### Answer Markdown

### TailwindCSS Loader for Webpack without PostCSS (recommended from v4.2 onwards)

In [PR #19610](https://github.com/tailwindlabs/tailwindcss/pull/19610), a native loader for Webpack was released under the name [`@tailwindcss/webpack`](https://www.npmjs.com/package/@tailwindcss/webpack). It will be available from v4.2 onwards and can be used with the following steps:

```none
npm uninstall @tailwindcss/postcss postcss postcss-loader
npm install -D tailwindcss @tailwindcss/webpack mini-css-extract-plugin css-loader
```

**webpack.config.js**
```js
const MiniCssExtractPlugin = require('mini-css-extract-plugin')

module.exports = {
  plugins: [new MiniCssExtractPlugin()],
  module: {
    rules: [
      {
        test: /\\.css$/i,
        use: [MiniCssExtractPlugin.loader, 'css-loader', '@tailwindcss/webpack'],
      },
    ],
  },
}
```

**CSS entrypoint** (e.g. `src/index.css`)
```css
@import "tailwindcss";
```

And start your build process:
```none
npx webpack serve
```

> Make sure your compiled CSS is included in the `<head>`, then start using Tailwind's utility classes to style your content.
> ```html
> <!doctype html>
> <html>
> <head>
>   <meta charset="UTF-8">
>   <meta name="viewport" content="width=device-width, initial-scale=1.0">
>   <link href="/dist/main.css" rel="stylesheet"> <!-- HERE -->
> </head>
> <body>
>   <h1 class="text-3xl font-bold underline">
>     Hello world!
>   </h1>
> </body>
> </html>

#### Customization

There is an option to configure the loader:

> ### `base`
> 
> The base directory to scan for class candidates. Defaults to the current working directory.
> 
> ```javascript
> {
>   loader: '@tailwindcss/webpack',
>   options: {
>     base: process.cwd(),
>   },
> }
> ```

> ### `optimize`
> 
> Whether to optimize and minify the output CSS. Defaults to `true` in production mode.
> 
> ```js
> {
>   loader: '@tailwindcss/webpack',
>   options: {
>     optimize: true, // or { minify: true }
>   },
> }
> ```

### Alternative: Webpack with PostCSS

If you don't want to use the loader, Webpack still supports using PostCSS, so `@tailwindcss/postcss` will continue to work from v4.0 onwards.

```none
npm uninstall @tailwindcss/webpack
npm install -D tailwindcss @tailwindcss/postcss postcss postcss-loader
```

**webpack.config.js** (way #01 - without `postcss.config.js`)
```js
// Source - https://stackoverflow.com/a/79402893
// Posted by rozsazoltan, modified by community. See post 'Timeline' for change history
// Retrieved 2026-02-04, License - CC BY-SA 4.0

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

or

**webpack.config.js** (way #02 - with `postcss.config.js`)
```js
// Source - https://stackoverflow.com/a/79402893
// Posted by rozsazoltan, modified by community. See post 'Timeline' for change history
// Retrieved 2026-02-04, License - CC BY-SA 4.0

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

**postcss.config.js**
```js
// Source - https://stackoverflow.com/a/79402893
// Posted by rozsazoltan, modified by community. See post 'Timeline' for change history
// Retrieved 2026-02-04, License - CC BY-SA 4.0

module.exports = {
  plugins: [
    [
      "@tailwindcss/postcss",
    ],
  ],
};
```

And whichever option you choose, the following is now mandatory:

**CSS entrypoint** (e.g. `src/main.css`)
```css
@import "tailwindcss";
```

And start your build process:
```none
npx webpack serve
```
