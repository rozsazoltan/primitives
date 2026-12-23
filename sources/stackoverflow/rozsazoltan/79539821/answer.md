# Stack Overflow Question 79539821 — Answers

- Question ID: 79539821
- Question title: How activate darkMode with TailwindCSS in Laravel 12
- Question URL: https://stackoverflow.com/questions/79539821/how-activate-darkmode-with-tailwindcss-in-laravel-12
- Question author: Bastard_Ape
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79539963
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79539821/how-activate-darkmode-with-tailwindcss-in-laravel-12/79539963#79539963
- Question author: Bastard_Ape

### Answer Markdown

This is not handled by Laravel; it is part of TailwindCSS. The configuration you provided works up to TailwindCSS v3.

Starting from v4, the `tailwind.config.js` file and the legacy JavaScript-based configuration are removed, although it is still possible to use them via the `@config` directive.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

In v4, dark mode is enabled by default but is activated based on the browser's `prefers-color-scheme` setting. It can be overridden manually, allowing you to control dark mode activation using the `.dark` class, for example. To achieve this, you need to override the behavior of the dark directive using `@custom-variant` a CSS-first configuration like this:
```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs
* [With system theme support](https://tailwindcss.com/docs/dark-mode#with-system-theme-support) - TailwindCSS v4 Docs

Related questions:

 * [How to use custom color themes in TailwindCSS v4?](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
 * [TailwindCSS v4 dark theme by class not working without dark tag](https://stackoverflow.com/a/79487205/15167500) - StackOverflow

Based on the details in your question and the fact that Laravel 12 defaults to supporting TailwindCSS v4, I think it would be worth reviewing the many breaking changes between v3 and v4. This will help you better understand the modifications and new features.

* [Get started with TailwindCSS using Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your TailwindCSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Cannot build frontend using Vite, TailwindCSS with PostCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Problem installing TailwindCSS with Vite](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
