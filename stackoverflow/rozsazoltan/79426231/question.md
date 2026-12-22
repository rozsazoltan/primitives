# Stack Overflow Question 79426231

- Question ID: 79426231
- Title: CSS files have a lot of unwanted code after running npm run build
- URL: https://stackoverflow.com/questions/79426231/css-files-have-a-lot-of-unwanted-code-after-running-npm-run-build
- Question author: Sanket P Bhamre
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have created Webpack 5 demo for plain HTML, CSS and JS using TailwindCSS v4.

* [GitHub: `sanketpbhamre/tailwind-4-webpack-5`](https://github.com/sanketpbhamre/tailwind-4-webpack-5)

Webpack CSS configuration
```js
module: {
  rules: [
    {
      test: /\.(s[ac]|c)ss$/i,
      use: [
        MiniCssExtractPlugin.loader,
        {
          loader: "css-loader",
          options: {
            importLoaders: 2,
          },
        },
        "postcss-loader",
        "sass-loader",
      ],
    },
  ],
},
```

PostCSS configuration
```js
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
    "postcss-preset-env": {
      // stage: 3,
      // features: {
      //   "nesting-rules": true,
      //   "custom-media-queries": true,
      //   "media-query-ranges": true,
      // },
    },
  },
};
```

style.css
```css
@import "tailwindcss";
```

In this project, when I execute `npm run build`, the emitted `.css` file have a lot of unwanted code. I didn't get where I am doing wrong. Also emitted `.css` is not minified.

I am following [Get Started TailwindCSS with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) manual.

I don't want to go with Vite. I am definitely looking for the solution in Webpack.

# EDIT #
As guided by @rozsazoltan, I have removed `sass-loader`. I still facing same issue.

Webpack CSS configuration
```js
module: {
  rules: [
    {
      test: /\.css$/i,
      use: [
        MiniCssExtractPlugin.loader,
        {
          loader: "css-loader",
          options: {
            importLoaders: 2,
          },
        },
        "postcss-loader",
      ],
    },
  ],
},
```

PostCSS configuration
```js
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```
