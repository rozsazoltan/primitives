# Stack Overflow Question 79502552 — Answers

- Question ID: 79502552
- Question title: Unknown word "use strict" error by upgrading TailwindCSS from v3 to v4
- Question URL: https://stackoverflow.com/questions/79502552/unknown-word-use-strict-error-by-upgrading-tailwindcss-from-v3-to-v4
- Question author: oliver
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79502766
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79502552/unknown-word-use-strict-error-by-upgrading-tailwindcss-from-v3-to-v4/79502766#79502766
- Question author: oliver

### Answer Markdown

The issue is that you're trying to mix a v3 installation with v4, which is the wrong approach. Reviewing the TailwindCSS v4 installation, they have separated the required packages for PostCSS and CLI: `@tailwindcss/postcss` and `@tailwindcss/cli`.

* [How to use TailwindCSS v4 & Vite without PostCSS](https://stackoverflow.com/a/79430130/15167500)
* [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500)

The first step is to remove the unnecessary packages - which I don't fully know since you are not mentioned in the question -:
```none
npm uninstall postcss-import autoprefixer
```

### PostCSS

Even if you want to integrate TailwindCSS with PostCSS at this point, you only need `tailwindcss`, `postcss`, and `@tailwindcss/postcss`, like this:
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

* [Install TailwindCSS v4 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss)

### Vite

However, starting from v4, Tailwind can be integrated directly into Vite (without PostCSS) using the `@tailwindcss/vite` Vite plugin:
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

* [Install TailwindCSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite)

### What's changed from v4?

Starting from v4, a minimum of Node.js v20 is required. The `init` process has been removed. The use of `tailwind.config.js` has been deprecated; instead, a CSS-first configuration has been introduced. The `@tailwind` directive is no longer used; instead, you should use `@import "tailwindcss";`.
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [Problem installing with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

Further breaking changes:
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow
