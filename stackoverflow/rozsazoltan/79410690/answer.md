# Stack Overflow Question 79410690 — Answers

- Question ID: 79410690
- Question title: Using :has selector with Tailwind adds empty :has() at the end
- Question URL: https://stackoverflow.com/questions/79410690/using-has-selector-with-tailwind-adds-empty-has-at-the-end
- Question author: Chrillewoodz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79410728
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79410690/using-has-selector-with-tailwind-adds-empty-has-at-the-end/79410728#79410728
- Question author: Chrillewoodz

### Answer Markdown

Also, regardless of the version, `:has()` at the end of the class name is not necessary, as it doesn't mean anything on its own. The error message likely refers to this.

```
/* in TailwindCSS v3 with tw- prefix */
[&:has(:focus-visible)]:before:tw-content-['']
```

I just overthought it:

## Without prefix

In TailwindCSS, there is no `tw-content` class, only [`content`](https://tailwindcss.com/docs/content).

```
[&:has(:focus-visible)]:before:content-['']
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="[&:has(:focus-visible)]:before:content-['🔵'] relative p-4 border border-gray-400">
      <input id="input" type="text" class="border">
    </div>

<!-- end snippet -->

## With prefix

### From TailwindCSS v4 onwards

If you use a prefix, the following is valid. The prefix should be connected with a colon (`:`) rather than a hyphen (`-`). Additionally, the prefix should always be used as the first utility. By default, this would be `tw:content`, but due to other utilities, you need to gradually place the appropriate utilities in between.

* [Using the prefix option](https://tailwindcss.com/docs/styling-with-utility-classes#using-the-prefix-option)

```
tw:[&:has(:focus-visible)]:before:content-['']
```

**main.css**
```css
@import "tailwindcss" prefix(tw);
```

**test.html**
```html
<div class="tw:[&:has(:focus-visible)]:before:content-['🔵'] tw:relative tw:p-4 tw:border tw:border-gray-400">
  <input id="input" type="text" class="tw:border">
</div>
```

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/oI6WU0XZL1)

### Until TailwindCSS v3

Until v3, prefixes had to be specified in the legacy JavaScript-based configuration. They did not function as utilities but were prepended to the original class name, independent of other utilities.

* [Prefix and important](https://v3.tailwindcss.com/docs/plugins#prefix-and-important)

```
[&:has(:focus-visible)]:before:tw-content-['']
```

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
export default {
  prefix: 'tw-',
}
```

**test.html**
```html
<div class="[&:has(:focus-visible)]:before:tw-content-['🔵'] tw-relative tw-p-4 tw-border tw-border-gray-400">
  <input id="input" type="text" class="tw-border">
</div>
```

* [TailwindCSS v3 Playground](https://play.tailwindcss.com/0IdJYnw1YN)

So the syntax you used in your question is correct if you're using TailwindCSS v3, but not in v4.
