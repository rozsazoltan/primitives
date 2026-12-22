# Stack Overflow Question 70750329

- Question ID: 70750329
- Title: Mix compile error when added `require('tailwindcss')` to webpack.config.js
- URL: https://stackoverflow.com/questions/70750329/mix-compile-error-when-added-requiretailwindcss-to-webpack-config-js
- Question author: Timothy Davis
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm just dipping my toes into using Laravel for the first time, after adding the line `require('tailwindcss')` in my `webpack.mix.js` file, I keep getting the following error when I run.

```none
npm run dev
```

```none
✖ Mix
  Compiled with some errors in 452.52ms

ERROR in ./resources/css/app.css

Module build failed (from ./node_modules/mini-css-extract-plugin/dist/loader.js):
  ModuleBuildError: Module build failed (from ./node_modules/postcss-loader/dist/cjs.js):
    TypeError: Cannot read property 'config' of undefined
      at getTailwindConfig (/path/node_modules/tailwindcss/lib/lib/setupTrackingContext.js:81:62)

[...]
```

I've looked into my version of Node.js and PostCSS being an issue, as my version of Node.js has been an issue that caused other problems I've had so far, but those two seem fine. If it matters, this is a Laravel project created with Composer on Ubuntu 20.04 with Laravel installer 4.2.9.
