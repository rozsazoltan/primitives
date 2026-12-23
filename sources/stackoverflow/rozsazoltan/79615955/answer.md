# Stack Overflow Question 79615955 — Answers

- Question ID: 79615955
- Question title: "Cannot read properties of undefined (reading 'input')" error
- Question URL: https://stackoverflow.com/questions/79615955/cannot-read-properties-of-undefined-reading-input-error
- Question author: Marco Wagner
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79616332
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79615955/cannot-read-properties-of-undefined-reading-input-error/79616332#79616332
- Question author: Marco Wagner

### Answer Markdown

### Module-based configuration file

Use the `postcss.config.mjs` module configuration file (or `.postcssrc` JSON configuration file) instead of `postcss.config.js`.

* [Install TailwindCSS v4 with Parcel (with `.postcssrc`)](https://tailwindcss.com/docs/installation/framework-guides/parcel) - TailwindCSS v4 Docs
* [Install TailwindCSS v4 with Next.js (with `postcss.config.mjs`)](https://tailwindcss.com/docs/installation/framework-guides/nextjs) - TailwindCSS v4 Docs

### New CSS-first configuration from v4

Additionally, you mentioned the `tailwind.config.js` configuration in your question. On that note, I'd like to point out that starting from v4, it is no longer used; instead, a CSS-first configuration approach has been introduced. Your v3 configuration would look like this in the future:

* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
* [Adding Custom Styles: Customizing your theme](https://tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v4 Docs
* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs
* [Relationship to utility classes](https://tailwindcss.com/docs/theme#relationship-to-utility-classes) - TailwindCSS v4 Docs

**style.css**
```css
@import "tailwindcss";

@theme {
  --font-sans: "Open Sans", sans-serif;
}
```

### How to can use legacy JavaScript-based configuration

If you still prefer to stick with the legacy JavaScript-based configuration, you can do it like this:

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

**./src/css/style.css**
```css
@import "tailwindcss";

@config "./../../tailwind.config.js";
```

**./tailwind.config.js**
```js
export default {
  // Starting from v4, this parameter no longer exists. Instead, you must use the @source CSS directive, but only if something isn't automatically detected by v4 due to an exclusion
  // content: ['./index.html', './src/**/*.{js,ts}'],

  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

### Automatic Source Detection

As I mentioned, starting from v4, the `content` property has been removed from the config file, so you can no longer use it. Instead, you must use the `@source` CSS directive - even alongside the config file. However, from v4 onwards, an automatic source detection feature has been integrated, which automatically scans and analyzes all source files except those listed in the `.gitignore` and the `node_modules` folder. For example, if you want to make a package detectable, the `@source` directive can be useful, as it allows you to supplement the automation with the package's file path. You can learn more about this in other more relevant questions:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

### Autoprefixer

Starting from TailwindCSS v4, there is no need to install or use the Autoprefixer package separately, as it is now included within TailwindCSS itself.

* [Upgrade guide: Using PostCSS](https://tailwindcss.com/docs/upgrade-guide#using-postcss) - TailwindCSS v3 to v4

> Additionally, in v4 imports and vendor prefixing is now handled for you automatically, so you can remove `postcss-import` and `autoprefixer` if they are in your project.

### Related breaking changes

* [`tailwind-css-4` tag info](https://stackoverflow.com/tags/tailwind-css-4/info) - StackOverflow
* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4
