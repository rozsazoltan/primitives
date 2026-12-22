# Stack Overflow Question 79695209 — Answers

- Question ID: 79695209
- Question title: Tailwind Typography Not Applying prose styles to Nuxt Content v3 (was working in Nuxt content v2)
- Question URL: https://stackoverflow.com/questions/79695209/tailwind-typography-not-applying-prose-styles-to-nuxt-content-v3-was-working-in
- Question author: BATMAN_2008
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79695284
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79695209/tailwind-typography-not-applying-prose-styles-to-nuxt-content-v3-was-working-in/79695284#79695284
- Question author: BATMAN_2008

### Answer Markdown

Okay, but TailwindCSS is not installed in your project - only the Typography plugin is.

### TailwindCSS v4

As of January 2025, the installation process has changed significantly, and the `tailwind.config.js` file is no longer used.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

If you follow the installation steps for v4, you won't need the `tailwind.config.js` file anymore — instead, you'll be able to add the plugin using the `@plugin` directive.

* [Install TailwindCSS v4 with Nuxt](https://tailwindcss.com/docs/installation/framework-guides/nuxt) - TailwindCSS v4 Docs
* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs
* [How to install Typography](https://github.com/tailwindlabs/tailwindcss-typography#installation) - Tailwind Typography Readme
* [How to configure `@tailwindcss/typography`](https://stackoverflow.com/a/79626930/15167500) - StackOverflow

```css
@import "tailwindcss";

@plugin "@tailwindcss/typography";
```

Just a review for configuration: Since the use of `tailwind.config.js` is no longer the default, it's worth considering migrating your configuration.

The `content` property is simple: from v4 onwards, there is automatic source detection by default, which can be further customized with the `@source` directive.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Adding an external source for detection](https://stackoverflow.com/a/79433685/15167500) - StackOverflow

For dark mode, you need the `@custom-variant` directive.

* [TailwindCSS dark mode can't change `<html>` or add `class="dark"`](https://stackoverflow.com/a/79423955/15167500) - StackOverflow

You can declare colors inside `@theme`.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Where are theme variables?](https://tailwindcss.com/docs/theme#what-are-theme-variables) - TailwindCSS v4 Docs
* [Generating all CSS variables](https://tailwindcss.com/docs/theme#generating-all-css-variables) - TailwindCSS v4 Docs

The `backgroundImage` setting has been removed; instead, you can declare your own `@utility`.

* [`backgroundImage` in tailwind config not working](https://stackoverflow.com/a/79690928/15167500) - StackOverflow

### TailwindCSS v3

* [Install TailwindCSS v3 with Nuxt](https://v3.tailwindcss.com/docs/guides/nuxtjs) - TailwindCSS v3 Docs

```js
// tailwind.config.js
module.exports = {
  theme: {
    // ...
  },
  plugins: [
    require('@tailwindcss/typography'),
    // ...
  ],
}
```
