# Stack Overflow Question 79440161 — Answers

- Question ID: 79440161
- Question title: Error when adding Tailwind CSS to an existing React - vite project
- Question URL: https://stackoverflow.com/questions/79440161/error-when-adding-tailwind-css-to-an-existing-react-vite-project
- Question author: Harshana
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79440185
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79440161/error-when-adding-tailwind-css-to-an-existing-react-vite-project/79440185#79440185
- Question author: Harshana

### Answer Markdown

### TailwindCSS v3

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```

* [Install TailwindCSS v3 with Vite](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

### TailwindCSS v4

* [Cannot build frontend with TailwindCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

However, if you want to install v4, I recommend reviewing the installation guides, as there are significant breaking changes between v3 and v4.

```
npm install tailwindcss @tailwindcss/vite
```

* [Get started with Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500)

Starting from v4, there is no need for an init process, as it has been completely removed. The `npx tailwindcss` command is also no longer required, as it has been separated into a dedicated `@tailwindcss/cli` package.

* [Deprecated `init` process](https://stackoverflow.com/a/79380522/15167500)

For Vite, a dedicated `@tailwindcss/vite` plugin has been created, while compatibility with PostCSS is ensured by the `@tailwindcss/postcss` plugin.

There is no need for Autoprefixer or PostCSS. V4 is built on a completely new engine, LightningCSS, and as a result, it no longer supports Sass, Less, or Stylus preprocessors.

* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)

v4 is designed for the long term, which is why the minimum browser requirements have been significantly increased. This is primarily justified by the use of great CSS features that have been available for a few years, such as `oklch()`, `color-mix()`, `@property`, and others. Check the minimum requirements here: [TailwindCSS v4 Browser Support](https://tailwindcss.com/docs/compatibility#browser-support)

Starting from v4, a CSS-first configuration is applied by default. However, it is possible to revert to the legacy JavaScript-based configuration using the `@config` directive. Because of this, a `tailwind.config.js` file is no longer required by default.

* [CSS-first configuration](https://stackoverflow.com/a/79421171/15167500)
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500)
