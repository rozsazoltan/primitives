# Stack Overflow Question 79429572

- Question ID: 79429572
- Title: Whenever I run my React-Vite it says [plugin:vite:esbuild] The service is no longer running
- URL: https://stackoverflow.com/questions/79429572/whenever-i-run-my-react-vite-it-says-pluginviteesbuild-the-service-is-no-lon
- Question author: Ayanfe TWEG
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

After running the `npm run dev`, it shows this:
> [plugin:vite:esbuild] The service is no longer running

My config files are properly set up although I don't have a config file for PostCSS also.

`vite.config.js`
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/postcss';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

I tried updating the esbuild but it's still the same.
