# Stack Overflow Question 79776628 — Answers

- Question ID: 79776628
- Question title: Tailwind CSS not applying cursor-pointer automatically to <a> and <button> in React + Vite
- Question URL: https://stackoverflow.com/questions/79776628/tailwind-css-not-applying-cursor-pointer-automatically-to-a-and-button-in-re
- Question author: Pawan Saini
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79776675
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79776628/tailwind-css-not-applying-cursor-pointer-automatically-to-a-and-button-in-re/79776675#79776675
- Question author: Pawan Saini

### Answer Markdown

The [`<button>` HTML element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) doesn't have a pointer cursor by default:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <button>Hello World</button>

<!-- end snippet -->

TailwindCSS did indeed handle the cursor automatically in earlier versions (until v3), but this behavior was intended to be removed starting with v4.0.0 what will fixed [issue #8961](https://github.com/tailwindlabs/tailwindcss/issues/8961).

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <!-- TailwindCSS v3.x.x -->
    <script src="https://cdn.tailwindcss.com"></script>

    <button class="bg-blue-500 text-white p-2">
      Buy Now
    </button>
    <button class="bg-blue-200 text-white p-2" disabled>
      Buy Now
    </button>

<!-- end snippet -->

From **v4.0.0-alpha.22** onward this is the default behavior by [PR #8962](https://github.com/tailwindlabs/tailwindcss/pull/8962) (_note: the PR's tag incorrectly shows v3.1.7_) and [PR #14061](https://github.com/tailwindlabs/tailwindcss/pull/14061).

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <!-- TailwindCSS v4.x.x -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <button class="bg-blue-500 text-white p-2">
      Buy Now
    </button>
    <button class="bg-blue-200 text-white p-2" disabled>
      Buy Now
    </button>

<!-- end snippet -->

But you can still extend it with your own CSS. It's best to add this extra styles inside `@layer base` - here's why:
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/q/79441698/15167500)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <!-- TailwindCSS v4.x.x -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* Your main CSS file */
    @import "tailwindcss";

    @layer base {
      button {
        cursor: pointer;
        
        &:is([disabled]) {
          cursor: not-allowed;
        }
      }
    }
    </style>

    <button class="bg-blue-500 text-white p-2">
      Buy Now
    </button>
    <button class="bg-blue-200 text-white p-2" disabled>
      Buy Now
    </button>

<!-- end snippet -->
