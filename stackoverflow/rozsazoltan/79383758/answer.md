# Stack Overflow Question 79383758 — Answers

- Question ID: 79383758
- Question title: How to set Tailwind CSS v4 global class?
- Question URL: https://stackoverflow.com/questions/79383758/how-to-set-tailwind-css-v4-global-class
- Question author: miyen
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79383770
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79383758/how-to-set-tailwind-css-v4-global-class/79383770#79383770
- Question author: miyen

### Answer Markdown

### New "CSS-first" configuration from v4 (instead of `tailwind.config.js`)

> **CSS-First Configuration**: Customize and extend the framework directly in CSS instead of JavaScript.

* [Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?](https://stackoverflow.com/a/79776252/15167500)

With TailwindCSS v4, you have the option to omit the tailwind.config.js file. You can find many new directives, such as `@theme`, which allows you to declare your custom settings directly in your CSS file, or `@plugin`, which lets you import TailwindCSS v4-compatible plugins directly in your CSS file.

I won't list all the new directives, but you can check them out here:
* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs

> ### Customizing your theme
> If you want to change things like your color palette, spacing scale, typography scale, or breakpoints, add your customizations using the `@theme` directive in your CSS:
> 
> ```css
> @theme {
>   --font-display: "Satoshi", "sans-serif";
>   --breakpoint-3xl: 1920px;
>   --color-avocado-100: oklch(0.99 0 0);
>   --color-avocado-200: oklch(0.98 0.04 113.22);
>   --color-avocado-300: oklch(0.94 0.11 115.03);
>   --color-avocado-400: oklch(0.92 0.19 114.08);
>   --color-avocado-500: oklch(0.84 0.18 117.33);
>   --color-avocado-600: oklch(0.53 0.12 118.34);
>   --ease-fluid: cubic-bezier(0.3, 0, 0, 1);
>   --ease-snappy: cubic-bezier(0.2, 0, 0, 1);
>   /* ... */
> }
> ```
> 
> Learn more about customizing your theme in the [theme variables documentation](https://tailwindcss.com/docs/theme).

* [**Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?**](https://github.com/tailwindlabs/tailwindcss/discussions/19020)
* [Adding Custom Styles: Customizing your theme](https://tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v4 Docs

> ### @plugin
> Use the `@plugin` directive to load a legacy JavaScript-based plugin:
> 
> ```css
> @plugin "@tailwindcss/typography";
> ```
> The `@plugin` directive accepts either a package name or a local path.

* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs

Related questions/answers for new CSS-first theme handling:
* [**How to use custom color themes in TailwindCSS v4**](https://stackoverflow.com/a/79499827/15167500)
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

### TailwindCSS v4 is backwards compatible with v3

> ### Using a JavaScript config file
> JavaScript config files are still supported for backward compatibility, but they are no longer detected automatically in v4.
> 
> If you still need to use a JavaScript config file, you can load it explicitly using the @config directive:
> 
> ```css
> @config "../../tailwind.config.js";
> ```

* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide

The configuration setting has changed by default. However, you have the option to declare the location of your `tailwind.config.js` file using a relative path in your default CSS file so you can use it again.
