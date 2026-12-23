# Stack Overflow Question 74350677 — Answers

- Question ID: 74350677
- Question title: hover OR focus in Tailwind CSS
- Question URL: https://stackoverflow.com/questions/74350677/hover-or-focus-in-tailwind-css
- Question author: Ed.an
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79530404
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/74350677/hover-or-focus-in-tailwind-css/79530404#79530404
- Question author: Ed.an

### Answer Markdown

What [KarsonJo wrote is perfect](https://stackoverflow.com/a/74565470/15167500) for v4 as well. However, in the case of the hover event, it's worth nesting it - just as the v4 hover: variant already works - so that it is only considered when available (meaning if it's not supported in the given browser, it should be ignored):

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [`@media (hover: hover)` - when hover is supported](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover#css) - MDN Docs
* [Registering a custom variant](https://tailwindcss.com/docs/hover-focus-and-other-states#registering-a-custom-variant) - TailwindCSS v4 Docs
* [Only apply `hover` states on devices that support - from v4.0.0-alpha.25 - #14500](https://github.com/tailwindlabs/tailwindcss/pull/14500) - GitHub

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant hocus {
      @media (hover: hover) {
        &:hover {
          @slot; /* apply when hovered and hover is avaliable */
        }
      }
      &:focus {
        @slot; /* or apply when focused */
      }
    }
    </style>

    <input class="hocus:text-green-500" value="foo bar" />

<!-- end snippet -->

So, KarsonJo's solution is good, but unfortunately, it doesn't check whether the hover event is supported on the given device.

This isn't a major issue when combining hover and focus, but if someone wants to build on this answer for a different use case, it's important to be aware of the need to check for hover support.
