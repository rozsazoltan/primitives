# Stack Overflow Question 79576271 — Answers

- Question ID: 79576271
- Question title: Scoped tailwind in NextJs page routes does not apply to media query
- Question URL: https://stackoverflow.com/questions/79576271/scoped-tailwind-in-nextjs-page-routes-does-not-apply-to-media-query
- Question author: fmsthird
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79576447
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79576271/scoped-tailwind-in-nextjs-page-routes-does-not-apply-to-media-query/79576447#79576447
- Question author: fmsthird

### Answer Markdown

### Problem

The syntax you described is incorrect on its own and does not work in CSS.

> ```css
> .tw-layout {
>   @tailwind base;
>   @tailwind components;
>   @tailwind utilities;
> }
> ```

* [TailwindCSS v3 Playground](https://play.tailwindcss.com/1cPmIHeQU7?file=css)

## Solution #1 - Native prefix in TailwindCSS

Simply use a prefix. With a unique prefix, your TailwindCSS classes can be completely separated from the other classes in your project.

### Until TailwindCSS v3

Until v3, prefixes had to be specified in the legacy JavaScript-based configuration. They did not function as utilities but were prepended to the original class name, independent of other utilities.

* [Prefix and important](https://v3.tailwindcss.com/docs/plugins#prefix-and-important)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    /* tailwind.config.js */
    tailwind.config = {
      prefix: 'tw-',
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="bg-red-800 text-white">
      Hello World - Not Working
    </div>
    <div class="tw-bg-red-800 tw-text-white">
      Hello World - Working with prefix
    </div>

<!-- end snippet -->

### From TailwindCSS v4

The prefix should be connected with a colon (`:`) rather than a hyphen (`-`). Additionally, the prefix should always be used as the first utility. By default, this would be `tw:content`, but due to other utilities, you need to gradually place the appropriate utilities in between.

* [Using the prefix option](https://tailwindcss.com/docs/styling-with-utility-classes#using-the-prefix-option)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* global.css */
    @import "tailwindcss" prefix(tw);
    </style>

    <div class="bg-red-800 text-white">
      Hello World - Not Working
    </div>
    <div class="tw:bg-red-800 tw:text-white">
      Hello World - Working with prefix
    </div>

<!-- end snippet -->

## Solution #2 - Namespace by PostCSS

In the question, the `tw-layout` described is a namespace that you can declare using an additional PostCSS plugin.

 * [`postcss-prefix-selector`](https://www.npmjs.com/package/postcss-prefix-selector) - npmjs.com
* [Options](https://www.npmjs.com/package/postcss-prefix-selector#Options) - PostCSS Prefix Selector Readme

This creates a different "prefix" for the classes compared to TailwindCSS. It doesn't add a prefix to every class like `tw-bg-red-500` or `tw:bg-red-500`; instead, it wraps them using a namespace class, so the output will be something like `.tw-layout .bg-red-500 { ... }`.

### Until TailwindCSS v3

```none
npm i -D tailwindcss@3 postcss autoprefixer postcssprefix-selector
```

**postcss.config.mjs**
```js
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import postcssPrefixSelector from 'postcss-prefix-selector';

export default {
  plugins: [
    tailwindcss(),
    autoprefixer(),
    postcssPrefixSelector({
      // Remember: this will apply to all the classes in your project by default, but it can be limited with the following parameters
      prefix: '.tw-layout',
      // You can exclude classes based on their names:
      exclude: ['.my-special-class-name'],
      // And you can specifically limit it to files as well, based on custom rules in the transform
      transform: function (prefix, selector, prefixedSelector, filePath, rule) {
         if (filePath.startsWith('...')) {
           return prefixedSelector; /* with namespace */
         }

         return selector; /* without namespace */
       },
    }),
  ],
};
```

**global.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

When use:
```html
<div class="bg-red-800 text-white">
  Hello World
</div>
```

Expected compiled CSS:
```css
.tw-layout .bg-red-800 {
  background-color: #f87171;
}
.tw-layout .text-white {
  color: white;
}
```

So it's only work with `.tw-layout` parent:
```html
<div class="tw-layout">
  <div class="bg-red-800 text-white">
    Hello World
  </div>
</div>
```

### From TailwindCSS v4

```none
npm i -D tailwindcss @tailwindcss/postcss postcss postcssprefix-selector
```

**postcss.config.mjs**
```js
import tailwindcss from '@tailwindcss/postcss';
import postcssPrefixSelector from 'postcss-prefix-selector';

export default {
  plugins: [
    tailwindcss(),
    postcssPrefixSelector({
      // Remember: this will apply to all the classes in your project by default, but it can be limited with the following parameters
      prefix: '.tw-layout',
      // You can exclude classes based on their names:
      exclude: ['.my-special-class-name'],
      // And you can specifically limit it to files as well, based on custom rules in the transform
      transform: function (prefix, selector, prefixedSelector, filePath, rule) {
         if (filePath.startsWith('...')) {
           return prefixedSelector; /* with namespace */
         }

         return selector; /* without namespace */
       },
    }),
  ],
};
```

**global.css**
```css
@import "tailwindcss";
```
