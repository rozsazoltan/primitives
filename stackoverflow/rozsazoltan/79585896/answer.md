# Stack Overflow Question 79585896 — Answers

- Question ID: 79585896
- Question title: Tailwind CSS and PostCSS not compiling in React + Vite + Typescript Stackblitz web application
- Question URL: https://stackoverflow.com/questions/79585896/tailwind-css-and-postcss-not-compiling-in-react-vite-typescript-stackblitz-w
- Question author: user29880840
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79782827
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79585896/tailwind-css-and-postcss-not-compiling-in-react-vite-typescript-stackblitz-w/79782827#79782827
- Question author: user29880840

### Answer Markdown

As the error message suggests, for TailwindCSS v4 you need to install and use a separate PostCSS plugin.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Internal server error: [postcss] It looks like you're trying to use tailwindcss directly as a PostCSS plugin](https://stackoverflow.com/a/79415114/15167500)

```none
npm uninstall postcss-import autoprefixer
npm install tailwindcss @tailwindcss/postcss postcss
```

**postcss.config.mjs** (instead of postcss.config.js)
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

But starting from v4, a separate Vite-specific plugin is also available.

```none
npm uninstall postcss-import autoprefixer @tailwindcss/postcss postcss
npm install tailwindcss @tailwindcss/vite
```

And there's no need for a `postcss.config.(m)js` file - only the Vite plugin needs to be used.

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
