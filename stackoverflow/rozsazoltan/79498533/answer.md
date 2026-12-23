# Stack Overflow Question 79498533 — Answers

- Question ID: 79498533
- Question title: Tailwind CSS npx command not working—No output, no errors
- Question URL: https://stackoverflow.com/questions/79498533/tailwind-css-npx-command-not-working-no-output-no-errors
- Question author: Likith
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79498562
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79498533/tailwind-css-npx-command-not-working-no-output-no-errors/79498562#79498562
- Question author: Likith

### Answer Markdown

### TailwindCSS v3

The error is here:
```none
npm install -D tailwindcss postcss autoprefixer
```

Since January 2025, the npm install tailwindcss command installs the new v4 version instead of the old v3. If you want to use TailwindCSS v3, follow:
```none
npm install -D tailwindcss@3 postcss autoprefixer
```

* [Get started TailwindCSS v3 with PostCSS](https://v3.tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v3 Docs

### Breaking changes from v4

The use of `tailwind.config.js` has been removed, and instead, you can use a simple CSS-first configuration. However, it's possible to use the legacy JavaScript-based configuration via the `@config` directive.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

Additionally, the `@tailwind` directive has been deprecated since v4. Use
```css
@import "tailwindcss";
```
instead.

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

In v4, the installation process has changed. It's now simpler. The `init` command has become obsolete and is no longer usable from v4 onwards because it's not needed anymore.

* [tailwindlabs/tailwindcss #15791 - `init` process not available](https://github.com/tailwindlabs/tailwindcss/discussions/15791#discussioncomment-11940580) - GitHub
* [Deprecated `init` process](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

Other related breaking changes in v4:
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

### TailwindCSS v4 with PostCSS

If you're interested in the new v4 version, review the many breaking changes and the new installation steps:

```none
npm install tailwindcss @tailwindcss/postcss postcss
```

**postcss.config.mjs**
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

**app.css**
```css
@import "tailwindcss";
```

* [Get started TailwindCSS v4 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs
* [How to use TailwindCSS v4 & Vite without PostCSS](https://stackoverflow.com/a/79430130/15167500) - StackOverflow
* [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500) - StackOverflow
* [Error when adding Tailwind CSS to an existing React](https://stackoverflow.com/a/79440185/15167500) - StackOverflow

### TailwindCSS v4 with CLI (without PostCSS)

Starting from v4, Vite, PostCSS, and CLI plugins have been split into 3 separate packages. It’s up to you which one you need. If you only need a clean TailwindCSS setup without Vite or PostCSS, you can use the CLI like this:

```none
npm install tailwindcss @tailwindcss/cli
```

**app.css**
```css
@import "tailwindcss";
```

* [Get started TailwindCSS v4 with CLI](https://tailwindcss.com/docs/installation/tailwind-cli) - TailwindCSS v4 Docs

The `npx tailwindcss` command is completely deprecated starting from v4, and instead, the `npx @tailwindcss/cli` command is used, like this:
```none
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
```

> PostCSS plugin and CLI are separate packages — the main `tailwindcss` package doesn't include these anymore since not everyone needs them, instead they should be installed separately using `@tailwindcss/postcss` and `@tailwindcss/cli`.
> <hr>
> 
> Source: [Open-sourcing our progress on Tailwind CSS v4.0 - Whats changed](https://tailwindcss.com/blog/tailwindcss-v4-alpha#whats-changed)

This is basically only necessary if you're not using it with a framework and want to run it from the command line. For this, a standalone `@tailwindcss/cli` package will help from v4 onwards.

**But remember:** the `init` process (which you mentioned in the question) has been removed starting from v4. There's no need for it, as `tailwind.config.js` is also no longer required in v4. Read more about the CSS-first configuration or v3 compatibility:

* [Deprecated `init` process](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
