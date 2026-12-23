# Stack Overflow Question 65784357 — Answers

- Question ID: 65784357
- Question title: TailwindCSS - Change Label When Radio Button Checked
- Question URL: https://stackoverflow.com/questions/65784357/tailwindcss-change-label-when-radio-button-checked
- Question author: wongx
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79544880
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/65784357/tailwindcss-change-label-when-radio-button-checked/79544880#79544880
- Question author: wongx

### Answer Markdown

### `[&>div]` arbitrary variants (avaliable from TailwindCSS v3.1)

With this, we can determine whether the div has a sibling `input:checked` element.

* [Arbitrary variants](https://tailwindcss.com/docs/adding-custom-styles#arbitrary-variants) - TailwindCSS v4 Docs
* [How to access all the direct children of a div in TailwindCSS v4?](https://stackoverflow.com/a/79426418/15167500) - StackOverflow
* [`tailwindlabs/tailwindcss` PR #8299: Arbitrary variants](https://github.com/tailwindlabs/tailwindcss/pull/8299) - GitHub

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <!-- Adjacent Sibling ( + ) -->
    <label class="p-4 flex flex-col gap-2 border p-4">
      <input checked type="checkbox" />
      <div class="[input:checked_+_&]:bg-red-600 p-2">Adjacent Sibling</div>
      <div class="[input:checked_+_&]:bg-red-600 p-2 bg-gray-300">This remains unchanged</div>
    </label>

    <!-- General Sibling ( ~ ) -->
    <label class="p-4 flex flex-col gap-2 border p-4 mt-4">
      <input checked type="checkbox" />
      <div class="[input:checked_~_&]:bg-blue-600 p-2 bg-gray-300">General Sibling</div>
      <div class="[input:checked_~_&]:bg-blue-600 p-2">General Sibling</div>
    </label>

<!-- end snippet -->

### `@custom-variant` (avaliable from TailwindCSS v4.0)

A custom variant can also be created, which allows us to find a sibling of the given element that is checked.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant sibling-checked (*:checked ~ &);
    </style>

    <label class="p-4 flex flex-col gap-2 border p-4">
      <input checked type="checkbox" />
      <div class="sibling-checked:bg-green-600 p-2">Example</div>
    </label>

<!-- end snippet -->

Or, for example, specifically only `input:checked`:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant input-checked (input:checked ~ &);
    </style>

    <label class="p-4 flex flex-col gap-2 border p-4">
      <input checked type="checkbox" />
      <div class="input-checked:bg-green-600 p-2">Example</div>
    </label>

<!-- end snippet -->

### `in-*` (avaliable from TailwindCSS v4.0)

The idea was raised in v3, but it became available in v4 to reference parent elements from child elements. The `in-*` variant serves this purpose, where, for example, with `in-[a:hover]:...`, the style added with the variant will be triggered when the parent `<a>` element's hover event occurs.

**Note**: _Although the syntax required to complete the task is a bit complex, I'll leave it here as an interesting example. Need to access the parent element and then check if it has an `input:checked` element._

* [Implicit groups](https://tailwindcss.com/docs/hover-focus-and-other-states#implicit-groups) - TailwindCSS v4 Docs
* [`tailwindlabs/tailwindcss` PR #15025: Add new `in-*` variant](https://github.com/tailwindlabs/tailwindcss/pull/15025) - GitHub

* [Next sibling combinator: `+`](https://developer.mozilla.org/en-US/docs/Web/CSS/Next-sibling_combinator) - MDN Docs
* [Subsequent sibling combinator: `~`](https://developer.mozilla.org/en-US/docs/Web/CSS/Subsequent-sibling_combinator) - MDN Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <label class="p-4 flex flex-col gap-2 border p-4">
      <input checked type="checkbox" />
      <div class="in-[label:has(input:checked)]:bg-red-600 p-2">Example</div>
    </label>

<!-- end snippet -->
