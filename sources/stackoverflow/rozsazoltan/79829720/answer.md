# Stack Overflow Question 79829720 — Answers

- Question ID: 79829720
- Question title: tailwind classes are loaded but coloring css variables no applied
- Question URL: https://stackoverflow.com/questions/79829720/tailwind-classes-are-loaded-but-coloring-css-variables-no-applied
- Question author: kobi shunak
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79830069
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79829720/tailwind-classes-are-loaded-but-coloring-css-variables-no-applied/79830069#79830069
- Question author: kobi shunak

### Answer Markdown

### New `@import "tailwindcss";` instead of `@tailwind`

Starting from TailwindCSS v4, the `@tailwind` directives are no longer used; instead, a single `@import` is required:
* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500)

> **Not supported from v4**
> ```css
> @tailwind base;
> @tailwind components;
> @tailwind utilities;
> ```
>
> **Supported from v4**
> ```css
> @import "tailwindcss";
> ```

### New CSS-first configuration instead of `tailwind.config.js`

Also, using `tailwind.config.js` (i.e., JS-based configuration) is no longer the default; instead, CSS-first configuration and automatic source detection have been introduced. Since there is a lot of similar content on this topic, I would rather refer to those instead of creating a duplicate:
* [New CSS-first configuration option in v4 (`@theme`, `@custom-variant`, `@utility`)](https://stackoverflow.com/a/79383770/15167500)
  * [How to use custom color themes (e.g. dark mode) in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [Automatic Source Detection from TailwindCSS v4 (instead of `content` property)](https://stackoverflow.com/a/79424690/15167500)
  * [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

I'll show you what your `card` color declaration would look like, for example:
```css
/* Reference: https://stackoverflow.com/a/79499827/15167500 */

@import "tailwindcss"; /* instead of @tailwind directives */

@plugin "tailwindcss-animate"; /* instead of plugins[] array */

@custom-variant dark (&:where(.dark, .dark *)); /* instead of darkMode: ["class"] */

/* Default colors (light mode) - instead of `theme.extend` */
/* Reference: https://github.com/tailwindlabs/tailwindcss/discussions/19020 (all namespaces and old-property pairs)*/
@theme {
  --color-card: hsl(210 100% 98%);
  --color-card-foreground: hsl(0 0% 11%);
}

/* Theme colors */
@layer theme {
  :root, :host {
    /* For dark mode */
    @variant dark {
      --color-card: hsl(222 28% 15%);
      --color-card-foreground: hsl(210 40% 98%);
    }
  }
}
```

As you can see, there is no longer a need for CSS variables that you then reference in a JS configuration. Instead, colors should be declared in @theme. TailwindCSS automatically creates a global variable for these, which can later be overridden with CSS, for example, for dark mode. For manually dark mode, you also need to override the variant selector using the new special `@custom-variant` directive.

References:
* [How to use custom color themes in TailwindCSS v4 - `@layer theme` & `@variant dark`](https://stackoverflow.com/a/79499827/15167500)
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
* [Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?](https://github.com/tailwindlabs/tailwindcss/discussions/19020)
* [Tailwind CSS v4 - Unknown at rule @plugin, @custom-variant, @theme, @utility, @variant, @apply, @source, @reference in global.css](https://stackoverflow.com/a/79513027/15167500)
* [Safelist from TailwindCSS v4](https://stackoverflow.com/a/79406229/15167500)

### PostCSS-plugin for TailwindCSS v4

For PostCSS, it is recommended to use `postcss.config.mjs` instead of `.js`. Furthermore, there is no need for Autoprefixer, as v4 already uses LightningCSS under the hood to perform the necessary adjustments and minification for the Baseline 2023 browsers (Chrome 111, Firefox 128, Safari 16.4) it supports.

References:
* https://tailwindcss.com/docs/compatibility
* https://tailwindcss.com/docs/upgrade-guide#using-postcss


### New Vite-plugin for TailwindCSS v4

For Vite, you can use a special plugin starting from v4, without PostCSS:
* [Vite-specific answer: Use new Vite plugin instead of PostCSS](https://stackoverflow.com/a/79415114/15167500)
