# Stack Overflow Question 79406769 — Answers

- Question ID: 79406769
- Question title: Laravel Mix keeps compiling every second without stop with Tailwind v4
- Question URL: https://stackoverflow.com/questions/79406769/laravel-mix-keeps-compiling-every-second-without-stop-with-tailwind-v4
- Question author: Dalton
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79406778
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79406769/laravel-mix-keeps-compiling-every-second-without-stop-with-tailwind-v4/79406778#79406778
- Question author: Dalton

### Answer Markdown

Some file that Webpack is watching is continuously updating after TailwindCSS runs. This results in an infinite loop. You should identify which file's updates are causing the issue and exclude it from Webpack's watch list.

* [`watchOptions` property](https://webpack.js.org/configuration/watch/#watchoptions) - Webpack Docs

```js
mix.webpackConfig({
  watchOptions: {
    ignored: /dist/,
  },
});
```
