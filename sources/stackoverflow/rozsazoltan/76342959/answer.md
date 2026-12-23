# Stack Overflow Question 76342959 — Answers

- Question ID: 76342959
- Question title: Tailwindcss in webpack configuration not getting applied
- Question URL: https://stackoverflow.com/questions/76342959/tailwindcss-in-webpack-configuration-not-getting-applied
- Question author: infodev
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79402912
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76342959/tailwindcss-in-webpack-configuration-not-getting-applied/79402912#79402912
- Question author: infodev

### Answer Markdown

From TailwindCSS v4 onwards, `tailwind.config.js` is no longer needed. TailwindCSS defaults to using CSS-first configuration. Webpack can be integrated with TailwindCSS through PostCSS. In TailwindCSS v4, you don't need to specify which files to scan. Tailwind automatically detects and processes them.

Laravel Mix connects Laravel with Webpack. So the question asked there was more about the relationship between Webpack and TailwindCSS. I wouldn't duplicate the entire installation process:

* [Laravel Mix don't build with Tailwind v4](https://stackoverflow.com/a/79402893/15167500) - StackOverflow

Useful guides related to this topic:

* [Get started with Tailwind CSS with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs
* [How to use `postcss-loader`](https://webpack.js.org/loaders/postcss-loader) - Webpack v5 Docs
* [CSS-first configuration instead of `tailwind.config.js`](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Docs
* [Use `@config` directive to legacy JavaScript-config](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
