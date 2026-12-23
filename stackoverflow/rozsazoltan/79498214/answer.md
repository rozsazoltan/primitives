# Stack Overflow Question 79498214 — Answers

- Question ID: 79498214
- Question title: How to fix Tailwind PostCSS plugin error?
- Question URL: https://stackoverflow.com/questions/79498214/how-to-fix-tailwind-postcss-plugin-error
- Question author: Lewis
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79498290
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79498214/how-to-fix-tailwind-postcss-plugin-error/79498290#79498290
- Question author: Lewis

### Answer Markdown

### TailwindCSS v4

Starting from v4, TailwindCSS provides separate plugins for PostCSS and Vite. You don't need to use both. For Vite, just use `@tailwindcss/vite` and you're good to go.

* [Get started with Tailwind CSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [How to use TailwindCSS v4 & Vite without PostCSS](https://stackoverflow.com/a/79430130/15167500) - StackOverflow
* [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500) - StackOverflow

Additionally, the `@tailwind` directive has been deprecated since v4. Use
```css
@import "tailwindcss";
```
instead.

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

Compared to v3, several breaking changes have been introduced. Here are some references to review these changes:

* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow
* [Problem TailwindCSS with Vite, after "npx tailwindcss init -p"](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [Error Installing Shadcn UI and Tailwind CSS in React.js Project with Vite](https://stackoverflow.com/a/79394025/15167500) - StackOverflow
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

### TailwindCSS v3

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```

Once this is done, the other steps remain unchanged: 

* [Get started with Tailwind CSS v3 with Vite](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs
