# Stack Overflow Question 79793777 — Answers

- Question ID: 79793777
- Question title: tailwind does not use CSS variables I defined in global.css
- Question URL: https://stackoverflow.com/questions/79793777/tailwind-does-not-use-css-variables-i-defined-in-global-css
- Question author: seena
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79793781
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79793777/tailwind-does-not-use-css-variables-i-defined-in-global-css/79793781#79793781
- Question author: seena

### Answer Markdown

The fact that your settings and utilities aren't working suggests an incorrect installation. There have been many breaking changes between v3 and v4.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [**How to use TailwindCSS v4 & Vite without PostCSS**](https://stackoverflow.com/a/79430130/15167500)
* [**How to use TailwindCSS v4 with Next.js or React.js & Vite**](https://stackoverflow.com/a/79500392/15167500)
* [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500)
* [`@import "tailwindcss";` does not work when used in a file with an `.scss` extension](https://stackoverflow.com/a/79753232/15167500)

In the latest version of TailwindCSS (v4), the JS-based `tailwind.config.js` file is no longer used by default. As a result, any configurations defined there are ignored by TailwindCSS.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500)
* [How to can create (functional) utilities with `@utility` without plugin](https://stackoverflow.com/a/79771971/15167500)

Instead, a new CSS-first configuration approach has been introduced. The use of `@tailwind` directives has been removed - now, only a single import is required.

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)

The mentioned `content` property is no longer needed - v4 comes with automatic source detection, which you can read more about here:

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
