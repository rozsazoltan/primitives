# Stack Overflow Question 73571264 — Answers

- Question ID: 73571264
- Question title: How to make content: '' (empty) or remove ::before selector in Tailwind?
- Question URL: https://stackoverflow.com/questions/73571264/how-to-make-content-empty-or-remove-before-selector-in-tailwind
- Question author: Areg Nikoghosyan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79398038
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/73571264/how-to-make-content-empty-or-remove-before-selector-in-tailwind/79398038#79398038
- Question author: Areg Nikoghosyan

### Answer Markdown

> If the [`content`]() property is not specified, has an invalid value, or has `normal` or **`none` as a value, then the `::before` pseudo-element is not rendered**. It behaves as if `display: none` is set.
>
> Source: https://developer.mozilla.org/en-US/docs/Web/CSS/::before

As mentioned earlier, you need to set the content value to empty using the `content-none` class. You can apply this to an element's `before` and `after` pseudo-elements using the `before:` and `after:` variants. In my playful example, the pseudo-elements have default content, but on hover, it is overridden by `content-none`.

* [`::before` and `::after` pseudo-elements: `before:` and `after:` variants](https://tailwindcss.com/docs/hover-focus-and-other-states#before-and-after) - TailwindCSS v4 Docs
* [`content` typography](https://tailwindcss.com/docs/content) - TailwindCSS v4 Docs
* [CSS: How to remove pseudo elements (after, before,...)?](https://stackoverflow.com/a/18736074/15167500) - StackOverflow (for native CSS)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="
      before:inline before:content-['before'] hover:before:content-none
      after:inline after:content-['after'] hover:after:content-none
    ">
      Hover me
    </div>

<!-- end snippet -->

In the case of classes, the "stronger" rule always prevails, meaning it either needs to contain more variants (the `hover:` variant overwrites the original one because of its higher specificity) or be applied as a `!important` rule (example: `before:!content-none` or `after:!content-none`).
