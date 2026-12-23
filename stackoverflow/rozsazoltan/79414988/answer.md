# Stack Overflow Question 79414988 — Answers

- Question ID: 79414988
- Question title: Internal server error: [postcss] It looks like you're trying to use tailwindcss directly as a PostCSS plugin
- Question URL: https://stackoverflow.com/questions/79414988/internal-server-error-postcss-it-looks-like-youre-trying-to-use-tailwindcss
- Question author: Iim Abdul Karim
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79415114
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79414988/internal-server-error-postcss-it-looks-like-youre-trying-to-use-tailwindcss/79415114#79415114
- Question author: Iim Abdul Karim

### Answer Markdown

There have been many significant breaking changes between TailwindCSS v3 and v4. Therefore, there are several possible ways to solve the issue in question (which is primarily a PostCSS-related problem, but can also be addressed with a Vite-specific solution).

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)
* [`tailwind-css-4` summary information](https://stackoverflow.com/tags/tailwind-css-4/info)

### PostCSS-related answer: Separated PostCSS plugin for TailwindCSS

> In v3, the `tailwindcss` package was a PostCSS plugin, but in v4 the PostCSS plugin lives in a dedicated `@tailwindcss/postcss` package.

Starting from v4, the `@tailwindcss/postcss` plugin has been separated from the TailwindCSS package, as it is not needed by everyone. You need to install this separate plugin and reference it from v4 to load TailwindCSS through PostCSS, like this:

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

 * [Get Start TailwindCSS using PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs
 * [Upgrade guide: Using PostCSS](https://tailwindcss.com/docs/upgrade-guide#using-postcss)

#### Deprecated PostCSS plugins from TailwindCSS v4 onwards

> Additionally, in v4 imports and vendor prefixing is now handled for you automatically, so you can remove `postcss-import` and `autoprefixer` if they are in your project.

Thanks to the structure of this separate plugin, you no longer need to use the autoprefixer and postcss-import packages.

```none
npm uninstall autoprefixer postcss-import
```

### Vite-specific answer: Use new Vite plugin instead of PostCSS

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
