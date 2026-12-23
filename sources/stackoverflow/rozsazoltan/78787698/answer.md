# Stack Overflow Question 78787698 — Answers

- Question ID: 78787698
- Question title: Tailwind break-words doesn't exist, how to solve?
- Question URL: https://stackoverflow.com/questions/78787698/tailwind-break-words-doesnt-exist-how-to-solve
- Question author: strangeQuirks
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79978251
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78787698/tailwind-break-words-doesnt-exist-how-to-solve/79978251#79978251
- Question author: strangeQuirks

### Answer Markdown

`word-break: break-word` is deprecated, and it is not equivalent to `overflow-wrap: break-word`.

For legacy compatibility, `word-break: break-word` behaves like:

```css
word-break: normal;      /* TW: break-normal (default value: normal) */
overflow-wrap: anywhere; /* TW: wrap-anywhere (default value: normal) */
```

This is defined in the CSS Text Module Level 4 specification:

> For compatibility with legacy content, the `word-break` property also supports a deprecated `break-word` keyword. When specified, this has the same effect as `word-break: normal` and `overflow-wrap: anywhere`, regardless of the actual value of the `overflow-wrap` property.

Reference: [CSS Text Module Level 4 - `word-break`](https://www.w3.org/TR/css-text-4/#word-break-property) and [Difference between overflow-wrap and word-break?](https://stackoverflow.com/a/60550553/15167500)

So if you want the closest modern equivalent in Tailwind CSS v4, use:

```html
wrap-anywhere
```

Example: https://play.tailwindcss.com/Srertepeyr

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="w-[400px] border-2 border-solid border-red-500">
      <div class="inline">
        <span class="wrap-anywhere text-left font-sans text-sm font-normal tracking-wide text-gray-950">
          sda sd asd as das da sd as das dasd asd as d asd a sd asd a sd asd as dasde: <a href="https://someurl.com/HoH9cZVi8CMdvxVUNjvOzceUPVQcVZvvkf8ZbCOVOco" target="_blank" rel="noreferrer" class="underline" style="">https://someurl.com/HoH9cZVi8CMdvxVUNjvOzceUPVQcVZvvkf8ZbCOVOco</a>
        </span>
      </div>
    </div>

<!-- end snippet -->

If you only want `overflow-wrap: break-word`, use:

```html
wrap-break-word
```

Reference: [Tailwind CSS - `overflow-wrap`](https://tailwindcss.com/docs/overflow-wrap)

The difference is subtle: `overflow-wrap: anywhere` also affects min-content intrinsic sizing, which can matter in flex or grid layouts. For long URLs inside constrained containers, `wrap-anywhere` is often the safer choice.
