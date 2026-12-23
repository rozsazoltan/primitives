# Stack Overflow Question 79617431 — Answers

- Question ID: 79617431
- Question title: React + Vite + TailwindCSS application is not building
- Question URL: https://stackoverflow.com/questions/79617431/react-vite-tailwindcss-application-is-not-building
- Question author: Kuba Bujak
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79617437
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79617431/react-vite-tailwindcss-application-is-not-building/79617437#79617437
- Question author: Kuba Bujak

### Answer Markdown

### Solution #1 - Vite with TailwindCSS (without PostCSS)

Starting with TailwindCSS v4, PostCSS is no longer needed if you're using Vite. If you're not using PostCSS for anything else, you should remove the `postcss.config.js` file and the related dependency.

```none
npm uninstall postcss postcss-import autoprefixer
```

### Solution #2 - PostCSS with TailwindCSS (with Vite)

If you're using a PostCSS plugin that's independent of TailwindCSS, it's recommended to avoid using the TailwindCSS Vite plugin and instead use TailwindCSS through PostCSS as well.

```none
npm uninstall autoprefixer @tailwindcss/vite
npm install tailwindcss @tailwindcss/postcss postcss
```

**postcss.config.mjs** (important: use `mjs` instead of `js`)
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

**vite.config.js**
```
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// ...

export default defineConfig({
  plugins: [react()],
  // ...
}
```
