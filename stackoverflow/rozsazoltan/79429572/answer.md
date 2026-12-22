# Stack Overflow Question 79429572 — Answers

- Question ID: 79429572
- Question title: Whenever I run my React-Vite it says [plugin:vite:esbuild] The service is no longer running
- Question URL: https://stackoverflow.com/questions/79429572/whenever-i-run-my-react-vite-it-says-pluginviteesbuild-the-service-is-no-lon
- Question author: Ayanfe TWEG
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79430130
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79429572/whenever-i-run-my-react-vite-it-says-pluginviteesbuild-the-service-is-no-lon/79430130#79430130
- Question author: Ayanfe TWEG

### Answer Markdown

### Solution #1: TailwindCSS v4 & Vite without PostCSS (recommended)

Since you're using Vite, you don't need PostCSS. TailwindCSS v4 provides a separate plugin for both Vite ([`@tailwindcss/vite`](https://www.npmjs.com/package/@tailwindcss/vite)) and PostCSS ([`@tailwindcss/postcss`](https://www.npmjs.com/package/@tailwindcss/postcss)).

To inject TailwindCSS into Vite, you only need to install the following packages:
```none
npm install tailwindcss @tailwindcss/vite
```

Then, modify the `vite.config.js` file as follows:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' /* instead of @tailwindcss/postcss */

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

After that, you just need to insert the import into your CSS file:
```css
@import "tailwindcss";
```

* [Get Started TailwindCSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs

### Solution #2: PostCSS & Vite with TailwindCSS v4

If you insist on using PostCSS, you only need to install the following packages:
```none
npm install tailwindcss @tailwindcss/postcss postcss
```

After that, you need to associate PostCSS with Vite,
* a.) modify the `postcss.config.js` file as follows:
    ```js    
    export default {
      plugins: {
        '@tailwindcss/postcss': {},
      },
    }
    ```

    Since Vite automatically uses PostCSS if a `postcss.config.js` file exists, you don't need to explicitly associate it with Vite. The installed TailwindCSS plugin will work accordingly.

    `vite.config.file` in this case:
    ```js
    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'

    export default {
      plugins: [
        react(),
      ],
    }
    ```

* b.) or modify the `vite.config.js` file as follows:
    ```js
    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'

    export default defineConfig({
      plugins: [
        react(),
      ],
      css: {
        postcss: {
          plugins: {
            '@tailwindcss/postcss': {},
          },
        },
      },
    });
    ```

    > For inline PostCSS config, it expects the same format as postcss.config.js. But for plugins property, only array format can be used.

    * [`css.postcss`](https://vite.dev/config/shared-options.html#css-postcss) - Vite Docs

After that, you just need to insert the import into your CSS file:
```css
@import "tailwindcss";
```

* [Get Started TailwindCSS v4 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss)
* [`css.transformer`](https://vite.dev/config/shared-options.html#css-transformer) - Vite Docs

### Some related information about TailwindCSS v4

* [Automatic Source Detection](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Deprecated: preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [New CSS-first configuration instead of legacy JavaScript-based](https://stackoverflow.com/a/79393666/15167500) - StackOverflow
