# Stack Overflow Question 79574715 — Answers

- Question ID: 79574715
- Question title: How to bundle Tailwind CSS styles in Published Component Library?
- Question URL: https://stackoverflow.com/questions/79574715/how-to-bundle-tailwind-css-styles-in-published-component-library
- Question author: Yahia
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79574802
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79574715/how-to-bundle-tailwind-css-styles-in-published-component-library/79574802#79574802
- Question author: Yahia

### Answer Markdown

### TailwindCSS v4

You're using v3.2 of the `tailwind-merge` package, but you haven't installed TailwindCSS. Up to v2.6, `tailwind-merge` supported TailwindCSS v3. Starting from v3, it supports the latest TailwindCSS v4.

You're also using Vite. TailwindCSS v4 has a dedicated Vite plugin. To install it, follow this guide:

* [Install TailwindCSS with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [How to install React with TailwindCSS (using Next.js or Vite)](https://stackoverflow.com/a/79500392/15167500) - StackOverflow

```none
npm install tailwindcss @tailwindcss/vite
```

**vite.config.js**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
})
```

**./src/index.css**
```css
@import "tailwindcss";

/* ... */
```

### Automatic Source Detection

I'm not familiar with the `@first-iraqi-bank/button` component you're using. What I do know is this: external source discovery is affected by the `.gitignore` file. Typically, `.gitignore` excludes the `node_modules` folder, which is also respected by TailwindCSS's automatic source detection. So, to allow Tailwind to scan a package, you'll need to explicitly include it:

**./src/index.css**
```css
@import "tailwindcss";
@source "./../node_modules/@first-iraqi-bank/button/dist";

/* ... */
```

I'm not sure if this package is even compatible with TailwindCSS v4. If it's not, it might be worth considering installing TailwindCSS v3 along with `tailwind-merge` v2.

* [Automatic source detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [TailwindCSS v4 does not apply styles in packages/components](https://stackoverflow.com/a/79542066/15167500) - StackOverflow

### Dynamic Class Names

Another thing I know is that dynamic class name declarations should be avoided in TailwindCSS. Since I'm not familiar with your package, I can't say for sure, but if it declares class names like color-${danger} or something similar, TailwindCSS won't be able to interpret them; not in v3, and not in v4 either.

* [Don't construct class names dynamically](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names) - TailwindCSS v4 Docs
