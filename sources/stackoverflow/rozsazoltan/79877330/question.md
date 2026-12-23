# Stack Overflow Question 79877330

- Question ID: 79877330
- Title: StencilJS is not capable of importing CSS files from dependencies via PostCSS
- URL: https://stackoverflow.com/questions/79877330/stenciljs-is-not-capable-of-importing-css-files-from-dependencies-via-postcss
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

By using the `@stencil-community/postcss` package, I enabled embedding PostCSS plugins into my StencilJS project. However, in this case, @imports in CSS files that point to dependencies do not work. For example, in the case of TailwindCSS:

> Build Error: Unable to read css import: @import "tailwindcss";

**./src/global/global.css**
```css
@import "tailwindcss";
```

**stencil.config.ts**
```js
import { Config } from '@stencil/core';
import { postcss } from '@stencil-community/postcss';
import tailwindcss from '@tailwindcss/postcss';

export const config: Config = {
  plugins: [
    postcss({
      plugins: {
        tailwindcss(),
      },
    }),
  ],
  namespace: 'app',
  globalStyle: 'src/global/global.css',
};
```

The error occurs with CSS from any dependency.
