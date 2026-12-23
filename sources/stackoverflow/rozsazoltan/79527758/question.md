# Stack Overflow Question 79527758

- Question ID: 79527758
- Title: Astro configuration with vite on the env
- URL: https://stackoverflow.com/questions/79527758/astro-configuration-with-vite-on-the-env
- Question author: Daniel
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm working through a course and need help adapting the following code for my Astro project configuration.

The original code I'm trying to replicate is:

```javascript
// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwind from '@astrojs/tailwind'; // https://astro.build/config

export default defineConfig({
  integrations: [tailwind()],
  env: {
    schema: {
      SHOW_BUY_BUTTON: envField.boolean({ context: 'server', access: 'public' }),
    },
  },
});
```

However, I have this configuration in my project:

```javascript
// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite'; // https://astro.build/config

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});
```

I need to include the environment variable configuration (`env: { schema: { SHOW_BUY_BUTTON: envField.boolean({ context: 'server', access: 'public' }) } }`) in my setup, but I can't figure out how to do this in my current config.

Can anyone help me modify my configuration to add the environment variable as shown in the original code?
