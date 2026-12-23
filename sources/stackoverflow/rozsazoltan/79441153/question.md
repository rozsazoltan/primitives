# Stack Overflow Question 79441153

- Question ID: 79441153
- Title: Pre-transform error DaisyUI v5 with TailwindCSS v4 using Rspack, PostCSS
- URL: https://stackoverflow.com/questions/79441153/pre-transform-error-daisyui-v5-with-tailwindcss-v4-using-rspack-postcss
- Question author: Ismael Álvarez
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm working on a project using Rspack, React, Tailwind CSS, and TypeScript. I'm having trouble integrating DaisyUI.

According to the official [DaisyUI v5 documentation for Vite](https://v5.daisyui.com/docs/install/vite/), you need to import DaisyUI in `tailwind.config.ts` and `postcss.config.js`, but I'm not sure how to adapt this for Rspack.

### Configuration

**postcss.config.mjs**
```js
export default { plugins: {"@tailwindcss/postcss": {},},};
```

**rsbuild.config.ts**
```js
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
 
export default defineConfig({
  plugins: [
    pluginReact()
]});
```

**rspack.config.ts**
```js
export default {
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          'postcss-loader', 
        ],
      },
    ],
  },
};
```

### And I discovered the location of the error

In my `app.css` file, I tried importing Tailwind and DaisyUI:
```css
@import "tailwindcss";
@import "daisyui"; /* When I add this line, it doesn't work */
```

However, when I uncomment the DaisyUI line, it doesn't work.

> Pre-transform error: Can't resolve 'daisyui' in ...

How can I configure Rspack properly so that DaisyUI works with Tailwind CSS? Do I need to add any specific configurations in `rspack.config.ts` or `postcss.config.mjs`?

I would appreciate any help or examples of a working setup.
