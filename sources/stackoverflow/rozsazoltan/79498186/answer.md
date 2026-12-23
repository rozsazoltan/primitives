# Stack Overflow Question 79498186 — Answers

- Question ID: 79498186
- Question title: Tailwind Installing error with internal server error with postcss config
- Question URL: https://stackoverflow.com/questions/79498186/tailwind-installing-error-with-internal-server-error-with-postcss-config
- Question author: Dipesh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79498197
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79498186/tailwind-installing-error-with-internal-server-error-with-postcss-config/79498197#79498197
- Question author: Dipesh

### Answer Markdown

### TailwindCSS v3

The error is here:
```none
npm install -D tailwindcss postcss autoprefixer
```

Since January 2025, the npm install tailwindcss command installs the new v4 version instead of the old v3. If you want to use TailwindCSS v3, follow:
```none
npm install -D tailwindcss@3 postcss autoprefixer
```

**postcss.config.js**
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  }
}
```

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**app.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

* [Get started TailwindCSS v3 with PostCSS](https://v3.tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v3 Docs

### TailwindCSS v4 with PostCSS (not recommended for Vite since v4)

If you're interested in the new v4 version, review the many breaking changes and the new installation steps:

```none
npm install tailwindcss @tailwindcss/postcss postcss
```

**postcss.config.mjs**
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

**app.css**
```css
@import "tailwindcss";
```

* [Get started TailwindCSS v4 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs

### TailwindCSS v4 with Vite (recommended)

From your question, I gathered that you want to implement TailwindCSS in Vite. Up until v3, this could only be done using PostCSS. However, starting from v4, a new plugin has been introduced for this purpose.

v4 can be installed independently with PostCSS, but a fully compatible `@tailwindcss/vite` plugin has been created for TailwindCSS with Vite.

By using this, the integration steps in Vite are as simple as:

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

* [Get started TailwindCSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
