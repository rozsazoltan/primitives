# Stack Overflow Question 79519148 — Answers

- Question ID: 79519148
- Question title: Missing tailwind.config.js in Latest Tailwind CSS and Next.js Versions - Issues Configuring Hero UI
- Question URL: https://stackoverflow.com/questions/79519148/missing-tailwind-config-js-in-latest-tailwind-css-and-next-js-versions-issues
- Question author: Hashan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79519233
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79519148/missing-tailwind-config-js-in-latest-tailwind-css-and-next-js-versions-issues/79519233#79519233
- Question author: Hashan

### Answer Markdown

### TailwindCSS v4

If you want to install TailwindCSS v4, review the changes and follow the new installation steps:

* [Get started TailwindCSS v3 with PostCSS for Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) - TailwindCSS v4 Docs
* [How to install TailwindCSS v4 with PostCSS instead of TailwindCSS v3?](https://stackoverflow.com/a/79515196/15167500) - StackOverflow
* [**What's breaking changes from v4?**](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs

```none
npm uninstall autoprefixer
npm install tailwindcss @tailwindcss/postcss postcss
```

From v4 onwards, the `init` process is no longer required.

* [**Problem installing TailwindCSS with "npx tailwindcss init -p" command**](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

**postcss.config.mjs**
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {}, /* instead of tailwindcss */
  }
}
```

From v4 onwards, tailwind.config.js is no longer needed.

* [**New CSS-first configuration in v4 (without `tailwind.config.js`)** - `@theme`, `@plugin`, `@variant`, `@custom-variant`, `@utility`](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

**global.css**
```css
@import "tailwindcss";
```

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

### TailwindCSS v3

Although older guides may state that these steps install TailwindCSS v3, since January 2025, running npm install tailwindcss actually installs the new v4 stable release.

Unfortunately, v4 introduces significant breaking changes and requires completely different installation steps. If you still want to use TailwindCSS v3, follow these steps:

```none
npm install tailwindcss@3
```

* [Problem installing TailwindCSS with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

The installation guide for TailwindCSS v3 has also been updated:
* [Get started TailwindCSS v3 with PostCSS for Next.js](https://v3.tailwindcss.com/docs/guides/nextjs) - TailwindCSS v3 Docs
* [Updating old (v3) installation guides - issue #1971](https://github.com/tailwindlabs/tailwindcss.com/issues/1971) - GitHub
* [Use `tailwindcss@3` in v3 docs - PR #2022](https://github.com/tailwindlabs/tailwindcss.com/pull/2022/files) - GitHub

```none
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init
```

**postcss.config.mjs**
```js
export default {
  plugins: {
    "tailwindcss": {},
  }
}
```

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**global.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
