# Stack Overflow Question 72226003 — Answers

- Question ID: 72226003
- Question title: How to change the background-color of unchecked checkbox?
- Question URL: https://stackoverflow.com/questions/72226003/how-to-change-the-background-color-of-unchecked-checkbox
- Question author: Yuray
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79774659
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72226003/how-to-change-the-background-color-of-unchecked-checkbox/79774659#79774659
- Question author: Yuray

### Answer Markdown

You can set this using the `appearance-none` utility, but make sure it's no longer active in the `checked` state.

* [Interactivity: `appearance`](https://tailwindcss.com/docs/appearance)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <input type="checkbox" class="appearance-none checked:appearance-auto size-3.5 bg-red-500" />
    <input type="checkbox" class="appearance-none checked:appearance-auto size-3.5 bg-red-500" checked />
    <input type="checkbox" class="appearance-none checked:appearance-auto size-3.5 accent-gray-500 bg-red-500" />
    <input type="checkbox" class="appearance-none checked:appearance-auto size-3.5 accent-gray-500 bg-red-500" checked />

<!-- end snippet -->

**Note**: _It's important that when using `appearance: none;` in CSS, you also need to redeclare the width, height, border, and border-radius. In the example, I only reset the width and height using the `size-3.5` utility._

From TailwindCSS v4 onward, you can use the `not-*` negation, i.e., the `not-checked:` variant, so there's no need to declare the reset separately.

* [Using `:not()` by `not-` variant-prefix](https://tailwindcss.com/docs/hover-focus-and-other-states#not)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <input type="checkbox" class="not-checked:appearance-none size-3.5 bg-red-500" />
    <input type="checkbox" class="not-checked:appearance-none size-3.5 bg-red-500" checked />
    <input type="checkbox" class="not-checked:appearance-none size-3.5 accent-gray-500 bg-red-500" />
    <input type="checkbox" class="not-checked:appearance-none size-3.5 accent-gray-500 bg-red-500" checked />

<!-- end snippet -->
