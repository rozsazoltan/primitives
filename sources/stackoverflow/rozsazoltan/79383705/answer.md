# Stack Overflow Question 79383705 — Answers

- Question ID: 79383705
- Question title: Cannot build frontend using Vite, TailwindCSS with PostCSS
- Question URL: https://stackoverflow.com/questions/79383705/cannot-build-frontend-using-vite-tailwindcss-with-postcss
- Question author: amos murmu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79383884
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79383705/cannot-build-frontend-using-vite-tailwindcss-with-postcss/79383884#79383884
- Question author: amos murmu

### Answer Markdown

### TailwindCSS v3

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```

Once this is done, the other steps remain unchanged: 

* [Get started with Tailwind CSS](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

### TailwindCSS v4

To install TailwindCSS v4, please refer to the updated installation and upgrade guides. 

* [Get started with Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs

Some related question for v4 upgrade:

* [How to use TailwindCSS v4 & Vite without PostCSS](https://stackoverflow.com/a/79430130/15167500)
* [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500)
* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500)
* [Automatic Source Detection from TailwindCSS v4 (instead of `content` property)](https://stackoverflow.com/a/79424690/15167500)
  * [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)
  * [`@import "tailwindcss";` does not work when used in a file with an `.scss` extension](https://stackoverflow.com/a/79753232/15167500)
  * [Sass and TailwindCSS v4 don't work together, but can be used separately](https://stackoverflow.com/a/79767026/15167500)
  * [How to use SCSS and TailwindCSS separately but side by side](https://stackoverflow.com/a/79743713/15167500)
* [Problem installing TailwindCSS with Vite, after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500)
* [Error Installing Shadcn UI and Tailwind CSS in React.js Project with Vite](https://stackoverflow.com/a/79394025/15167500)

I see you're using v4. The use of `tailwind.config.js` has been removed, and instead, you can use a simple CSS-first configuration. However, it's possible to use the legacy JavaScript-based configuration via the `@config` directive.

* [New CSS-first configuration option in v4 (`@theme`, `@custom-variant`, `@utility`)](https://stackoverflow.com/a/79383770/15167500)
* [TailwindCSS v4 is backwards compatible with v3 (`@config`)](https://stackoverflow.com/a/79383770/15167500)
* [How to can create (functional) utilities with `@utility` without plugin](https://stackoverflow.com/a/79771971/15167500)

### TailwindCSS v4 with Vite

```none
npm uninstall postcss autoprefixer
npm install tailwindcss @tailwindcss/vite
```

* [Upgrade guide: new Vite plugin introduced](https://tailwindcss.com/docs/upgrade-guide#using-vite) - TailwindCSS v3 to v4
* [Getting started with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [[vite] Internal server error: Failed to load PostCSS config](https://stackoverflow.com/a/79415114/15167500)

### TailwindCSS v4 with PostCSS

```none
npm uninstall autoprefixer
npm install tailwindcss @tailwindcss/postcss postcss
```

* [Upgrade guide: separated PostCSS plugin introduced](https://tailwindcss.com/docs/upgrade-guide#using-postcss) - TailwindCSS v3 to v4
* [Getting started with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs
* [[postcss] It looks like you're trying to use tailwindcss directly as a PostCSS plugin](https://stackoverflow.com/a/79415114/15167500)
