# Stack Overflow Question 79537932 — Answers

- Question ID: 79537932
- Question title: Tailwind CLI does not generate CSS for all classes
- Question URL: https://stackoverflow.com/questions/79537932/tailwind-cli-does-not-generate-css-for-all-classes
- Question author: MagicLudo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79538263
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79537932/tailwind-cli-does-not-generate-css-for-all-classes/79538263#79538263
- Question author: MagicLudo

### Answer Markdown

From January 2025, TailwindCSS v4 has been released. In your question, you mentioned that you're using the latest v4 release. However, several points in your question still reflect v3 practices.

### TailwindCSS v3

If you want to use v3, you need to perform a version-specific installation instead of npm install tailwindcss:
```none
npm install tailwindcss@3
```

### TailwindCSS v4

If you want to work with v4, it's worth reviewing some important breaking changes:

* [Get started with Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [How to upgrade TailwindCSS to v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

Here are a few key ones based on your question:

The `tailwind.config.js` file has been removed in favor of a CSS-first configuration approach.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

The content parameter has been removed; starting from v4, you no longer need to list the paths to scanned files. Instead, an automatic source detector does this for you.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

The `@tailwind` directives have been removed; you now need to perform a simple import in your main CSS file.

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

```css
@import "tailwindcss";
```

The CLI and PostCSS packages have been separated; they are no longer part of the `tailwindcss` package. Instead, they are available as `@tailwindcss/cli` and `@tailwindcss/postcss`.

* [Separated CLI package for TailwindCSS v4](https://stackoverflow.com/a/79442801/15167500) - StackOverflow
* [Using Tailwind CLI by separated package](https://tailwindcss.com/docs/upgrade-guide#using-tailwind-cli) - TailwindCSS v3 to v4
* [Using TailwindCSS v4 with Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli) - TailwindCSS v4 Docs

Based on your question, you need the `@tailwindcss/cli` package. The command has also changed from `npx tailwindcss`, as seen here:

```none
npx @tailwindcss/cli -i ./src/css/input.css -o ./src/css/output.css
```

Unique source declaration instead of automatic source detection:

**./src/css/input.css**
```css
@import "tailwindcss" source("./../templates/test_endpoint.html");
```

or

**./src/css/input.css**
```css
@import "tailwindcss" source(none); /* none = disable autoamtic source detection */

@source "./../templates/test_endpoint.html"; /* add ./templates/test_endpoint.html path to sources */
```

Related similar answer for unique source declaration from TailwindCSS v4 CLI:
* [How can generate separate CSS files for different sections in TailwindCSS v4 without using the content setting?](https://stackoverflow.com/a/79535922/15167500) - StackOverflow
