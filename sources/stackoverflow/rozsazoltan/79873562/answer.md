# Stack Overflow Question 79873562 — Answers

- Question ID: 79873562
- Question title: Tailwind CSS generates incorrect compiled CSS for escaped characters of JavaScript strings
- Question URL: https://stackoverflow.com/questions/79873562/tailwind-css-generates-incorrect-compiled-css-for-escaped-characters-of-javascri
- Question author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79873563
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79873562/tailwind-css-generates-incorrect-compiled-css-for-escaped-characters-of-javascri/79873563#79873563
- Question author: rozsazoltan

### Answer Markdown

Since TailwindCSS does not execute the code and does not evaluate how many backslashes will appear in the final output, it can only rely on the class name as written in the source. Therefore, you must ensure that the correct class name appears in the JSX code, and to achieve this you need to use [`String.raw()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/raw) to avoid forcing the backslash to be escaped as a string literal:

```js
String.raw`after:content-['\a0_·_']` // will be "after:content-['\a0_·_']"
```

```html
<div className={String.raw`after:content-['\a0_·_']`} /> {/* class="after:content-['\a0_·_']" */}
```

## Answer 2 of 2

- Answer ID: 79873579
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79873562/tailwind-css-generates-incorrect-compiled-css-for-escaped-characters-of-javascri/79873579#79873579
- Question author: rozsazoltan

### Answer Markdown

A possible solution is to avoid passing the content statically to TailwindCSS and instead reference a CSS variable.

```html
<div className="after:content-(--text)" /> {/* class="after:content-(--text)" */}
```

```css
@layer utilities {
  /* for after:content-(--text) */
  .after\:content-\(--text\) {
    &::after {
      --tw-content: var(--text);
      content: var(--tw-content);
    }
  }
}
```

In this case, you only need to set the value of the CSS variable via style attribute.

**TailwindCSS v4**
```html
<div
  className="after:content-(--text)"
  style={{
    "--text": "\\a0 · "
  }}
/>
```

**TailwindCSS v3**
```html
<div
  className="after:content-[var(--text)]"
  style={{
    "--text": "\\a0 · "
  }}
/>
```

**Note**: _`_` is a special character that TailwindCSS uses instead of a space. Since TailwindCSS no longer handles the value, can use a space again._ (Reference: [Handling whitespace](https://tailwindcss.com/docs/adding-custom-styles#handling-whitespace))
