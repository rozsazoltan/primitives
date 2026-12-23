# Stack Overflow Question 79454279 — Answers

- Question ID: 79454279
- Question title: How to use TailwindCSS v4 with spring boot and Java template Engine
- Question URL: https://stackoverflow.com/questions/79454279/how-to-use-tailwindcss-v4-with-spring-boot-and-java-template-engine
- Question author: San Jaisy
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79513779
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79454279/how-to-use-tailwindcss-v4-with-spring-boot-and-java-template-engine/79513779#79513779
- Question author: San Jaisy

### Answer Markdown

**TLDR**:
* a new separate CLI package is needed.
* no source declaration is required;
* there is no need for `tailwind.config.js` (but you can still use it, detailed below);
* you don't need to use the `@tailwind` directives, instead use `@import 'tailwindcss';`;

### Separate CLI package

Starting from TailwindCSS v4, the required CLI and PostCSS code snippets have been separated into dedicated packages: `@tailwindcss/cli` and `@tailwindcss/postcss`. It looks like you'll need to install `@tailwindcss/cli` to properly use your build and watch commands.

> In v4, Tailwind CLI lives in a dedicated `@tailwindcss/cli` package. Update any of your build commands to use the new package instead:
> ```none
> npx @tailwindcss/cli -i input.css -o output.css
> ```

```json
"scripts": {
  "build": "npx @tailwindcss/cli -i ./style.css -o ../resources/static/main.css --minify",
  "watch": "npx @tailwindcss/cli --watch -i ./style.css -o ../resources/static/main.css --watch"
}
```

* [Using Tailwind CLI](https://tailwindcss.com/docs/upgrade-guide#using-tailwind-cli) - TailwindCSS v3 to v4 upgrade guide
* [Use `npx @tailwindcss/cli` instead of `npx tailwindcss` #1955](https://github.com/tailwindlabs/tailwindcss.com/issues/1955) - GitHub

### There is no need to declare sources

TailwindCSS v4 comes with automatic source detection, so there is no need to declare sources. The only paths excluded are those specified in `.gitignore`. For more details, see here:

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

> ### Which files are scanned
> Tailwind will scan every file in your project for class names, **except in the following cases**:
> 
> * **Files that are in your `.gitignore` file**
> * Binary files like images, videos, or zip files
> * CSS files
> * Common package manager lock files

* [Setting your base path: `@import "tailwindcss" source("../src");`](https://tailwindcss.com/docs/detecting-classes-in-source-files#setting-your-base-path) - TailwindCSS v4 Docs
* [Disable automatic detection: `@import "tailwindcss" source(none);`](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection) - TailwindCSS v4 Docs

**Note**: For example, it's important to pay attention if you want to load class names from a dependency. These are typically excluded from the repository with `.gitignore`, and TailwindCSS v4's automatic source detection is designed to exclude them as well. However, with the `@source` directive, you can override this. e.g. Yes, I don't request the `node_modules` folder because of `.gitignore`, but with `@source`, I specifically request the `node_modules/mypackage` folder.

* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive) - TailwindCSS v4 Docs

### New CSS-first configuration

The `tailwind.config.js file` has been removed. Instead, a CSS-first configuration approach has been introduced, offering many useful new CSS directives.

* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Problem installing TailwindCSS with Vite, after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

However, you can still use the legacy JavaScript-based configuration with the `@config` directive (though content declaration is no longer needed in this case).

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

### Simpler CSS import

The `@tailwind` directives are deprecated and should be replaced with a single `@import "tailwindcss";`.

* [Removed @tailwind directives](https://tailwindcss.com/docs/upgrade-guide#removed-tailwind-directives) - TailwindCSS v3 to v4 upgrade guide
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

### What's changed from TailwindCSS v4?

There have been several breaking changes besides these, which are not related to your question. These might also interest you:

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4 upgrade guide
* [Cannot build frontend using TailwindCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
