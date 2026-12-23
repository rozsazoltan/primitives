# Stack Overflow Question 79527758 — Answers

- Question ID: 79527758
- Question title: Astro configuration with vite on the env
- Question URL: https://stackoverflow.com/questions/79527758/astro-configuration-with-vite-on-the-env
- Question author: Daniel
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79531559
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79527758/astro-configuration-with-vite-on-the-env/79531559#79531559
- Question author: Daniel

### Answer Markdown

The difference between the two codes is the way TailwindCSS is imported. Up until TailwindCSS v3, it didn't have a direct Vite plugin, and it could only be connected to Astro.js through PostCSS. Starting from v4, TailwindCSS has official Vite plugin support.

This only affects your Astro.js configuration in the sense that you no longer need to use the connector integration provided by Astro.js. Instead, there is a native Vite plugin that you can declare under the `vite.plugins` key instead of `integrations` key.

Now, in order to achieve your goal, you need to merge the appropriate keys from both configurations. From the first configuration, keep the env (since you need it); and from the second configuration, keep the Vite plugins (this replaces the integrations). Like this:

```js
// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite'; // https://astro.build/config

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      SHOW_BUY_BUTTON: envField.boolean({ context: 'server', access: 'public' }),
    },
  },
});
```
