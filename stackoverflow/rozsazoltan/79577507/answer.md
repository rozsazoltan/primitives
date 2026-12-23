# Stack Overflow Question 79577507 — Answers

- Question ID: 79577507
- Question title: Tailwind 4 Utilities Failing ("Cannot apply unknown utility class") in Next.js 15 (Pages Router) Build
- Question URL: https://stackoverflow.com/questions/79577507/tailwind-4-utilities-failing-cannot-apply-unknown-utility-class-in-next-js-1
- Question author: Amritanshu SINGH
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79577853
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79577507/tailwind-4-utilities-failing-cannot-apply-unknown-utility-class-in-next-js-1/79577853#79577853
- Question author: Amritanshu SINGH

### Answer Markdown

Since TailwindCSS v4, TailwindCSS needs to be imported differently. Due to incorrect import, your classes didn't exist, so you couldn't use them. This is how it should look correctly:

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

```css
@import "tailwindcss";

@layer base {
  html {
    font-family: 'Inter', sans-serif;
    scroll-behavior: smooth;
  }

  body {
    @apply bg-gray-50 text-gray-900 antialiased;
  }

  a {
    @apply text-primary-600 hover:text-primary-700 transition-colors duration-150;
  }
}
```

In addition, starting from v4, the default usage of `tailwind.config.js` has been discontinued. The file itself is no longer necessary, as a CSS-first configuration has been introduced. You can read more about it here:

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs

There have indeed been many breaking changes that even AI models haven't fully kept up with. It's worth going through the StackOverflow and TailwindCSS resources regarding this. A lot of guides, videos, and documentation created for TailwindCSS v3 have become outdated in v4.

### CSS-first configuration based on your `tailwind.config.js`

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variables](https://tailwindcss.com/docs/theme) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@theme {
  /* Font families */
  --font-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
               "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif,
               "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";

  /* Colors */
  --color-transparent: transparent;
  --color-current: currentColor;
  /* There's no need to declare black, white, gray, red, or green — they're included in TailwindCSS by default */
  /* Primary color */
  --color-primary-600: #2563EB;
  --color-primary-700: #1D4ED8;
  --color-primary: #2563EB;
  /* Secondary color */
  --color-secondary: #FACC15; /* Example: yellow-400, adjust to your desired value */

  /* Ring offset */
  --ring-offset-color: #ffffff;
}

@layer base {
  html {
    font-family: 'Inter', sans-serif;
    scroll-behavior: smooth;
  }

  body {
    @apply bg-gray-50 text-gray-900 antialiased;
  }

  a {
    @apply text-primary-600 hover:text-primary-700 transition-colors duration-150;
  }
}
```

Related:
* [My react and tailwind app are applying the class but the style does not change](https://stackoverflow.com/a/79511050/15167500) - StackOverflow
* [Custom @font-face Font Ignored by Tailwind CSS v4 with Vite and React](https://stackoverflow.com/a/79575119/15167500) - StackOverflow
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow

There's no need to declare default colors - as you did in your `tailwind.config.js` - unless you want to override them. If you're fine with the default values, you don't need to declare anything.

If you want to remove a default color (e.g., `green`), you can do so like this:

```css
--color-green-*: initial;
```
This will remove utilities like `text-green-500`, etc.

However, note that `text-green-500` and similar classes aren't included in the compiled CSS unless you actually use them in your code - so removing them manually often isn't necessary.
