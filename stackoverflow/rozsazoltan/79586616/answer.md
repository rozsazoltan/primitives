# Stack Overflow Question 79586616 — Answers

- Question ID: 79586616
- Question title: Pagination UI is broken
- Question URL: https://stackoverflow.com/questions/79586616/pagination-ui-is-broken
- Question author: ramedju
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79592556
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79586616/pagination-ui-is-broken/79592556#79592556
- Question author: ramedju

### Answer Markdown

### TailwindCSS v4

I assume you're using the latest stable release of TailwindCSS, v4. In that case, you don't need a tailwind.config.js file - automatic source detection will recognize all your sources and analyze the TailwindCSS class names used in them to generate the compiled CSS accordingly.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

However, this automatic detection skips paths listed in your `.gitignore` (and now, by default, the entire `node_modules` directory as well). This isn't a bug - it's done for performance reasons, to avoid scanning unnecessary packages. That's why you need to manually include them using the recently added method in the documentation:

* [Pagination with TailwindCSS](https://laravel.com/docs/12.x/pagination#tailwind) - Laravel 12.x Docs

**resources/css/app.css**
```css
@import 'tailwindcss';

@source '../../vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php';
```

### TailwindCSS v3

If you're still using the older v3 of TailwindCSS, you need to manually specify the content discovery paths in your `tailwind.config.js`. In that case, you'll need to extend the specified paths to include the pagination Blade file from the Laravel package.

* [Configuring source paths](https://v3.tailwindcss.com/docs/content-configuration#configuring-source-paths) - TailwindCSS v3 Docs

In TailwindCSS v2, the JIT mode was introduced, which is referenced in the Laravel 11.x documentation. Starting from TailwindCSS v3, the JIT configuration mode is enabled by default.

* [Pagination with TailwindCSS](https://laravel.com/docs/11.x/pagination#tailwind-jit) - Laravel 11.x Docs

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
     './resources/**/*.blade.php',
     './resources/**/*.js',
     './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
  ],
  // ...
}
```
