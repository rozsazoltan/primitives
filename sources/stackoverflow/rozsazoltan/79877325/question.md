# Stack Overflow Question 79877325

- Question ID: 79877325
- Title: StencilJS cannot find a valid PostCSS plugin
- URL: https://stackoverflow.com/questions/79877325/stenciljs-cannot-find-a-valid-postcss-plugin
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m passing a valid PostCSS plugin to StencilJS in the usual way via the PostCSS configuration, and I get an unexpected error message at runtime:

> Build Error: @tailwindcss/postcss is not a PostCSS plugin at Processor.normalize ...

**stencil.config.ts**
```js
import { Config } from '@stencil/core';
import { postcss } from '@stencil-community/postcss';

export const config: Config = {
  plugins: [
    postcss({
      plugins: [
        '@tailwindcss/postcss': {},
      ],
    })
  ]
};
```
