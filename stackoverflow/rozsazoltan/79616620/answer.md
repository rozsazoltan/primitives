# Stack Overflow Question 79616620 — Answers

- Question ID: 79616620
- Question title: Why @tailwind utilities; stopped working all of sudden?
- Question URL: https://stackoverflow.com/questions/79616620/why-tailwind-utilities-stopped-working-all-of-sudden
- Question author: Rox
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79616764
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79616620/why-tailwind-utilities-stopped-working-all-of-sudden/79616764#79616764
- Question author: Rox

### Answer Markdown

> The canonical plugin for handling this with PostCSS is [postcss-import](https://github.com/postcss/postcss-import).
> 
> To use it, install the plugin via npm:
> ```none
> npm install -D postcss-import
> ```

**postcss.config.js**
```js
module.exports = {
  plugins: {
    'postcss-import': {},
    tailwindcss: {},
    autoprefixer: {},
  }
}
```

* [Using with preprocessors](https://v3.tailwindcss.com/docs/using-with-preprocessors) - TailwindCSS v3 Docs

In this case, the `@tailwind` directives cannot be used either; use this:

**globals.scss**
```css
@import "tailwindcss/base";
@import "tailwindcss/components";
@import "tailwindcss/utilities";

@import "boxicons/css/boxicons.min.css";

.wrapper {
  @apply max-w-5xl mx-auto p-5;
}

p:not(:first-of-type) {
  @apply mt-3;
}
```

> To add support for nested declarations, we recommend our bundled `tailwindcss/nesting` plugin, which is a PostCSS plugin that wraps [postcss-nested](https://github.com/postcss/postcss-nested) or [postcss-nesting](https://github.com/csstools/postcss-plugins/tree/main/plugins/postcss-nesting) and acts as a compatibility layer to make sure your nesting plugin of choice properly understands Tailwind’s custom syntax.
> 
> It's included directly in the `tailwindcss` package itself, so to use it all you need to do is add it to your PostCSS configuration, somewhere before Tailwind:

**postcss.config.js**
```js
module.exports = {
  plugins: {
    'postcss-import': {},
    'tailwindcss/nesting': {},
    tailwindcss: {},
    autoprefixer: {},
  }
}
```

* [Nesting](https://v3.tailwindcss.com/docs/using-with-preprocessors#nesting) - TailwindCSS v3 Docs

## Answer 2 of 2

- Answer ID: 79617573
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79616620/why-tailwind-utilities-stopped-working-all-of-sudden/79617573#79617573
- Question author: Rox

### Answer Markdown

A year ago, they posted an issue that deals with a similar error message:

* [`vercel/next.js` #67513 - TailwindCSS not working with `--turbo` on `dev`](https://github.com/vercel/next.js/issues/67513) - GitHub

@N1ve5h's research found that the absence of the `autoprefixer` package causes a similar error message. Is the `autoprefixer` definitely installed, or is it just being used in the configuration?

```none
npm install -D tailwindcss@3 postcss autoprefixer
```

In another bug report submitted for HeroUI, a similar issue is mentioned, but it is not related to `@apply`. I think the two bugs might be connected to each other:

* [`heroui-inc/heroui` #4414 - Failed to compile with Turbopack](https://github.com/heroui-inc/heroui/issues/4414) - GitHub
