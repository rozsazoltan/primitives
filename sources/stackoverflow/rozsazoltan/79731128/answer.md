# Stack Overflow Question 79731128 — Answers

- Question ID: 79731128
- Question title: DaisyUI theme not applying, always shows default theme in Laravel + Vite + TailwindCSS
- Question URL: https://stackoverflow.com/questions/79731128/daisyui-theme-not-applying-always-shows-default-theme-in-laravel-vite-tailw
- Question author: Muhammad Sameed
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79731137
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79731128/daisyui-theme-not-applying-always-shows-default-theme-in-laravel-vite-tailw/79731137#79731137
- Question author: Muhammad Sameed

### Answer Markdown

As the documentation also mentions, Tailwind CSS v4 comes with many breaking changes and completely different installation steps and configuration. You are trying to apply v3 installation steps while using the latest v4 Tailwind.

* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages) - related for TailwindCSS v4

Since you mentioned you’re using Vite, from v4 onward PostCSS is no longer needed either. You can easily install it with the following steps:
* [Install TailwindCSS v4 with Vite plugin for Laravel-Vite](https://tailwindcss.com/docs/installation/framework-guides/laravel/vite) - TailwindCSS v4 Docs
* [Install DaisyUI v5 for TailwindCSS v4](https://daisyui.com/docs/install/) - DaisyUI v5 Docs

```none
npm uninstall postcss postcss-import autoprefixer
npm install tailwindcss @tailwindcss/vite daisyui
```

Use the new Vite plugin:

* [How to use TailwindCSS v4 & Vite without PostCSS](https://stackoverflow.com/a/79430130/15167500)

**vite.config.js**
```js
import { defineConfig } from 'vite'
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    laravel([
      'resources/css/app.css',
      'resources/js/app.js',
    ]),
  ],
})
```

The `@tailwind` directives are deprecated; instead, a single import is needed:

* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

**resources/css/app.css**
```css
@import "tailwindcss";
```

Starting from Tailwind CSS v4, thanks to the CSS-first configuration, you no longer need to use `tailwind.config.js` - this file can be deleted.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500) - StackOverflow

Instead, you configure everything in `app.css`, where you add plugins, colors, etc.:

**resources/css/app.css**
```css
@import "tailwindcss";
@plugin "daisyui";
```

For understanding CSS-first configuration and the new DaisyUI setup:
* [How to switch to a CSS-first config in Tailwind CSS v4](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration) - related for TailwindCSS v4
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [How to add custom DaisyUI theme with CSS-first config?](https://daisyui.com/docs/themes/) - DaisyUI v5 Docs
* [DaisyUI themes are not working for Vite + React project](https://stackoverflow.com/a/79523936/15167500) - StackOverflow

Extra for Laravel specifically, it may be recommended to add some sources. Although Tailwind CSS v4 has automatic source detection, changes to files in the paths declared in `@source` will definitely trigger an update of the currently generated CSS by TailwindCSS.

```css
@import "tailwindcss";

@source '../../vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php';
@source '../../storage/framework/views/*.php';
@source '../**/*.blade.php';
@source '../**/*.js';

@plugin "daisyui";
```
