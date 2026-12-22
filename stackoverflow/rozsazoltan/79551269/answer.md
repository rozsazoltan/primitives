# Stack Overflow Question 79551269 — Answers

- Question ID: 79551269
- Question title: TailwindCSS v4 with Sass not working in Webpack
- Question URL: https://stackoverflow.com/questions/79551269/tailwindcss-v4-with-sass-not-working-in-webpack
- Question author: Kevin Garcia
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79551473
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79551269/tailwindcss-v4-with-sass-not-working-in-webpack/79551473#79551473
- Question author: Kevin Garcia

### Answer Markdown

TailwindCSS v4 no longer supports Sass, Less, and Stylus preprocessors. You are using Sass, which is why it is not working.

You can either use TailwindCSS v3 with a version-specific installation or remove Sass.

```
npm install -D tailwindcss@3
```

### Deprecated: preprocessors support

> ##### Sass, Less, and Stylus
> Tailwind CSS v4.0 is a full-featured CSS build tool designed for a specific workflow, and is not designed to be used with CSS preprocessors like Sass, Less, or Stylus.
> 
> Think of Tailwind CSS itself as your preprocessor — you shouldn't use Tailwind with Sass for the same reason you wouldn't use Sass with Stylus.
> 
> Since Tailwind is designed for modern browsers, you actually don't need a preprocessor for things like nesting or variables, and Tailwind itself will do things like bundle your imports and add vendor prefixes.

* [Compatibility](https://tailwindcss.com/docs/compatibility#sass-less-and-stylus) - TailwindCSS v4 Docs

For more details:
* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StacKOverflow
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StacKOverflow
* [`tailwindlabs/tailwindcss` #15716 by Robin Malfait:<br>Migration tool doesn't recognize .scss files](https://github.com/tailwindlabs/tailwindcss/issues/15716#issuecomment-2619593290) - GitHub
* [`tailwindlabs/tailwindcss` #16793 by Philipp Spiess:<br>TailwindCSS v4 why ignores .scss files](https://github.com/tailwindlabs/tailwindcss/discussions/16793#discussioncomment-12311565) - GitHub

### How to implement TailwindCSS v4 to Webpack

I don't really like duplicating answers, so I'll refer to one that specifically outlines the installation steps for Option #2 and Option #3 - focusing solely on setting up Webpack + PostCSS + TailwindCSS v4.

* [How to install TailwindCSS v4 with Webpack (or Laravel Mix)](https://stackoverflow.com/a/79402893/15167500) - StackOverflow

> **postcss.config.js**
> ```js
> module.exports = {
>   plugins: [
>     [
>       "@tailwindcss/postcss",
>     ],
>   ],
> };
> ```
> 
> **webpack.config.js**
> ```js
> module.exports = {
>   module: {
>     rules: [
>       {
>         test: /\.css$/i,
>         use: ["style-loader", "css-loader", "postcss-loader"],
>       },
>     ],
>   },
> };
> ```

* Source: [In the previous comments](https://stackoverflow.com/questions/79551269/tailwindcss-v4-with-sass/79551473#comment140294620_79551473).
