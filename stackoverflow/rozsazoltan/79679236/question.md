# Stack Overflow Question 79679236

- Question ID: 79679236
- Title: Use Vite aliases with TailwindCSS @reference directive
- URL: https://stackoverflow.com/questions/79679236/use-vite-aliases-with-tailwindcss-reference-directive
- Question author: Cereal Killer
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have an alias for the `main.css` file in my `vite.config.js`:
```js
import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@main-css": path.resolve(__dirname, "./client/main.css"),
    },
  },
})
```

then in my Vue components I can use that alias with `@import`, but not with Tailwind's `@reference` directive:
```css
<style lang="postcss" scoped>
// this works
@import '@main-css';

// this doesn't
@reference '@main-css';
</style>
```
