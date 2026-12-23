# Stack Overflow Question 61949967 — Answers

- Question ID: 61949967
- Question title: How do I add tailwindcss to vite version 0 to 3? (not including V4)
- Question URL: https://stackoverflow.com/questions/61949967/how-do-i-add-tailwindcss-to-vite-version-0-to-3-not-including-v4
- Question author: Denis Tsoi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79538862
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/61949967/how-do-i-add-tailwindcss-to-vite-version-0-to-3-not-including-v4/79538862#79538862
- Question author: Denis Tsoi

### Answer Markdown

Although this is an old question, newcomers still need relevant information. The question originally referred to v3, where TailwindCSS could only be integrated into Vite via PostCSS. Many good answers were provided for this implementation.

### TailwindCSS v4
However, since January 2025, with the release of TailwindCSS v4, a new `@tailwindcss/vite` Vite plugin has been introduced, allowing direct integration of TailwindCSS into Vite without PostCSS. See:

```none
npm install tailwindcss @tailwindcss/vite
```

**vite.config.js**
```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
```

**app.css**
```css
@import "tailwindcss";
```

* [Get started with TailwindCSS using Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your TailwindCSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Cannot build frontend using Vite, TailwindCSS with PostCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Problem installing TailwindCSS with Vite](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
