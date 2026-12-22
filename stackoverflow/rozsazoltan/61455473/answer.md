# Stack Overflow Question 61455473 — Answers

- Question ID: 61455473
- Question title: How to use :not() in tailwind.css
- Question URL: https://stackoverflow.com/questions/61455473/how-to-use-not-in-tailwind-css
- Question author: Reza Majidi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79842761
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/61455473/how-to-use-not-in-tailwind-css/79842761#79842761
- Question author: Reza Majidi

### Answer Markdown

### `not-*` variant (avaliable from TailwindCSS v4.0)

Starting with TailwindCSS v4, the [`not-*` variant was introduced](https://tailwindcss.com/blog/tailwindcss-v4#not-variant), which allows you to negate existing variants. This removes the need for arbitrary values. The variant received a bug fix in v4.0.10 by [PR #16825](https://github.com/tailwindlabs/tailwindcss/pull/16825), and from v4.1.15 onward it became allowed to combine it with the `in-*` and `has-*` variants by [PR #19100](https://github.com/tailwindlabs/tailwindcss/pull/19100).

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <ul>
      <li class="not-last:bg-sky-100">Item</li>
      <li class="not-last:bg-sky-200">Item</li>
      <li class="not-last:bg-sky-300">Item</li>
    </ul>

<!-- end snippet -->

### `[:not(*)]` arbitrary variant (avaliable from TailwindCSS v3.1)

Although earlier answers mentioned it, it is not clear in exactly which versions it can be used. The arbitrary variant was first introduced in v3.1 in [PR #8299](https://github.com/tailwindlabs/tailwindcss/pull/8299). You can provide any CSS selector, so with the arbitrary variant you are able to target anything that CSS itself can target.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <ul>
      <li class="[&:not(:last-child)]:bg-sky-100">Item</li>
      <li class="[&:not(:last-child)]:bg-sky-200">Item</li>
      <li class="[&:not(:last-child)]:bg-sky-300">Item</li>
    </ul>


<!-- end snippet -->

### `@custom-variant` (avaliable from TailwindCSS v4.0)

In extreme cases, if you use a special CSS selector very frequently, it may be better to give it a name and declare it as a custom variant so you can shorten your code. In TailwindCSS v4 you can do this easily with the `@custom-variant` directive.

Tip: In v4 it is worth declaring the variant without negation, so you can also declare its negation for the custom variant using the `not-*` variant. Of course, with more complex CSS selectors this does not always work.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant disabled (&[disabled]);
    </style>

    <ul>
      <li class="not-[&[disabled]]:bg-sky-100 [&[disabled]]:font-bold">Item</li>
      <li class="not-[&[disabled]]:bg-sky-200 [&[disabled]]:font-bold">Item</li>
      <li class="not-[&[disabled]]:bg-sky-300 [&[disabled]]:font-bold" disabled>Item</li>
    </ul>

    <ul>
      <li class="not-disabled:bg-amber-100 disabled:font-bold">Item</li>
      <li class="not-disabled:bg-amber-200 disabled:font-bold">Item</li>
      <li class="not-disabled:bg-amber-300 disabled:font-bold" disabled>Item</li>
    </ul>

<!-- end snippet -->
