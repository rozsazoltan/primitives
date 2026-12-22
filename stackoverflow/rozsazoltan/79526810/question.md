# Stack Overflow Question 79526810

- Question ID: 79526810
- Title: How can implement darkmode in TailwindCSS v4 using Vite in React project?
- URL: https://stackoverflow.com/questions/79526810/how-can-implement-darkmode-in-tailwindcss-v4-using-vite-in-react-project
- Question author: Eslam Gomaa
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How can implement dark mode in TailwindCSS v4 using Vite in React project? I did the below code but it didn't work?

**vite.config.js**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  darkMode: "media", 
  plugins: [
    react(),
    tailwindcss(),
     
  ],
})
```
