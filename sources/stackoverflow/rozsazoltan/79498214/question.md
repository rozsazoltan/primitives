# Stack Overflow Question 79498214

- Question ID: 79498214
- Title: How to fix Tailwind PostCSS plugin error?
- URL: https://stackoverflow.com/questions/79498214/how-to-fix-tailwind-postcss-plugin-error
- Question author: Lewis
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Not one LLM was able to help me fix this issue, so here I am. I'm building a Vite + React + TS project and it fails to build because of this error: [plugin:vite:css] [postcss] It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin. The PostCSS plugin has moved to a separate package, so to continue using Tailwind CSS with PostCSS you'll need to install `@tailwindcss/postcss` and update your PostCSS configuration. The first one is a 

I have tried:  
- uninstalling tailwindcss/postcss
- reconfiguring the plugin array inside postcss from 
```require('tailwindcss') to require('@tailwindcss/postcss')```
- adding import @tailwindcss to my global css

My PostCSS file 
```export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
```

My Vite file
```import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```
my index.css (snippet)
```@import "tailwindcss";
@tailwind base;
@tailwind components;
@tailwind utilities;


@layer base {
  html {
```

Appreciate any help
