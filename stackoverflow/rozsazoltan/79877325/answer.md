# Stack Overflow Question 79877325 — Answers

- Question ID: 79877325
- Question title: StencilJS cannot find a valid PostCSS plugin
- Question URL: https://stackoverflow.com/questions/79877325/stenciljs-cannot-find-a-valid-postcss-plugin
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79877326
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79877325/stenciljs-cannot-find-a-valid-postcss-plugin/79877326#79877326
- Question author: rozsazoltan

### Answer Markdown

Yes, StencilJS by itself is not capable of interpreting PostCSS. A community plugin, `@stencil-community/postcss`, enables this. Since it’s a third-party plugin, it may behave differently from the official PostCSS configuration. As it hasn't been actively updated for two years, similar unexpected errors can be expected. The solution is to import the PostCSS plugins as JS and then pass the result by running them as JS functions:

**stencil.config.ts**
```js
import { Config } from '@stencil/core';
import { postcss } from '@stencil-community/postcss';
import tailwindcss from '@tailwindcss/postcss';

export const config: Config = {
  plugins: [
    postcss({
      plugins: [
        tailwindcss(),
      ],
    })
  ]
};
```

Reference:
* [How to install and use TailwindCSS into StencilJS via PostCSS](https://stackoverflow.com/q/79877279/15167500)
