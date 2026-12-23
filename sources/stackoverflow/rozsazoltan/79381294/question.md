# Stack Overflow Question 79381294

- Question ID: 79381294
- Title: Daisy UI and TailwindCSS configuration error
- URL: https://stackoverflow.com/questions/79381294/daisy-ui-and-tailwindcss-configuration-error
- Question author: Rinkal
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

So when I am import Daisy UI than configuration is show the error like this I want to use Daisy UI component in my frontend and I am using latest TailwindCSS version.

I'm getting error when starting the dev server after importing Daisy UI in my TailwindCSS project:

> TypeError: handler is not a function

**vite.config.js**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import daisyui from 'daisyui'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    daisyui,
  ],
})
```
