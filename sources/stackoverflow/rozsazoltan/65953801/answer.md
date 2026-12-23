# Stack Overflow Question 65953801 — Answers

- Question ID: 65953801
- Question title: How to implement the last-child using Tailwind?
- Question URL: https://stackoverflow.com/questions/65953801/how-to-implement-the-last-child-using-tailwind
- Question author: Diego Oriani
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79397946
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/65953801/how-to-implement-the-last-child-using-tailwind/79397946#79397946
- Question author: Diego Oriani

### Answer Markdown

In both TailwindCSS v3 and v4, you have multiple options for this. First, you can define different styling for the `first:` and `last:` elements. Secondly, by using the `:not` variant, you can target the opposite: `not-first:` and `not-last:`.

* [`:first` variant](https://tailwindcss.com/docs/hover-focus-and-other-states#last-child) - TailwindCSS v4 Docs
* [`:last` variant](https://tailwindcss.com/docs/hover-focus-and-other-states#last-child) - TailwindCSS v4 Docs
* [`:not` variant](https://tailwindcss.com/docs/hover-focus-and-other-states#not) - TailwindCSS v4 Docs

These variants always override the originally specified settings, so I'll illustrate my example with two text colors. Blue represents the base color, while the red color is the overriding special case (if it's first/last/not-first/not-last).

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <hr> * :last variant -> blue (last:text-red-400)
    <div>
      <div class="text-blue-400 last:text-red-400">First</div>
      <div class="text-blue-400 last:text-red-400">...</div>
      <div class="text-blue-400 last:text-red-400">Last (*)</div>
    </div>

    <hr> * :not-last variant -> red (not-last:text-red-400)
    <div>
      <div class="not-last:text-red-400 text-blue-400">First (*)</div>
      <div class="not-last:text-red-400 text-blue-400">... (*)</div>
      <div class="not-last:text-red-400 text-blue-400">Last</div>
    </div>

    <hr> * :first variant -> red (first:text-red-400)
    <div>
      <div class="first:text-red-400 text-blue-400">First (*)</div>
      <div class="first:text-red-400 text-blue-400">...</div>
      <div class="first:text-red-400 text-blue-400">Last</div>
    </div>

    <hr> * :not-first variant -> blue (not-first:text-red-400)
    <div>
      <div class="text-blue-400 not-first:text-red-400">First</div>
      <div class="text-blue-400 not-first:text-red-400">... (*)</div>
      <div class="text-blue-400 not-first:text-red-400">Last (*)</div>
    </div>

<!-- end snippet -->
