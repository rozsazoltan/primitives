# Stack Overflow Question 79503340 — Answers

- Question ID: 79503340
- Question title: how to install tailwindcss in monorepo like turborepo
- Question URL: https://stackoverflow.com/questions/79503340/how-to-install-tailwindcss-in-monorepo-like-turborepo
- Question author: Dksinha
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79503453
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79503340/how-to-install-tailwindcss-in-monorepo-like-turborepo/79503453#79503453
- Question author: Dksinha

### Answer Markdown

### TailwindCSS v3

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```

Once this is done, the other steps remain unchanged: 

* [Get started with Tailwind CSS](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

### TailwindCSS v4 with PostCSS

Follow TailwindCSS guide for PostCSS:
* [Install TailwindCSS v4 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs

```none
npm install tailwindcss @tailwindcss/postcss postcss
```

Then you can easily integrate TailwindCSS to `postcss.config.mjs` using the `@tailwindcss/postcss` plugin released from v4 like this:
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

And import TailwindCSS to main `global.css`:
```css
@import "tailwindcss";
```

### What's changed from v4?

In v4, numerous breaking changes were introduced. A minimum of Node.js v20 is required for usage. The `init` process has been removed. The `tailwind.config.js` file has been deprecated in favor of a CSS-first configuration. The `@tailwind` directive has been replaced with `@import "tailwindcss";`. Support for Sass, Less, and Stylus preprocessors has been removed. See all changes:

* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [Problem installing with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
