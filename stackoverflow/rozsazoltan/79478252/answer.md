# Stack Overflow Question 79478252 — Answers

- Question ID: 79478252
- Question title: How to disable dark mode in TailwindCSS 4
- Question URL: https://stackoverflow.com/questions/79478252/how-to-disable-dark-mode-in-tailwindcss-4
- Question author: Carmen
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79478827
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79478252/how-to-disable-dark-mode-in-tailwindcss-4/79478827#79478827
- Question author: Carmen

### Answer Markdown

You can adjust the dark variant behavior using `@custom-variant` like this:

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/ED5oMgAhw5?file=css)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));
    </style>

    <div class="bg-red-400 dark:bg-green-400 h-24 w-46">
      Light bg-red-400
    </div>

    <div class="dark">
      <div class="bg-red-400 dark:bg-green-400 h-24 w-46">
        Dark dark:bg-green-400
      </div>
    </div>

<!-- end snippet -->

This way, it no longer works based on the default prefers-color-scheme, but instead follows the `.dark` parent class. Of course, you can assign any other setting to it.

Generated CSS will be:
```css
.bg-red-400 {
  background-color: var(--color-red-400);
}
.dark\:bg-green-400 {
  &:where(.dark, .dark *) {
    background-color: var(--color-green-400);
  }
}
```

So, if you want to disable it, simply override the default rule with the `@custom-variant` directive and optionally set a rule that never applies.

Related:

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [Dark mode](https://tailwindcss.com/docs/dark-mode) - TailwindCSS v4 Docs
* [Toggling dark mode **manually**](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs
* [TailwindCSS dark mode can't change by class](https://stackoverflow.com/a/79423955/15167500) - StackOverflow

Other related:
* [TailwindCSS: How to do a light mode only modification?](https://stackoverflow.com/a/79434267/15167500) - StackOverflow
* [Change CSS custom property value depending on theme in Tailwind v4](https://stackoverflow.com/a/79386856/15167500) - StackOverflow

### Known issues

My solution works because dark mode will only activate manually. However, a class with a `dark:` variant still gets included in the production CSS. Once I learn more, I'll update the response on how to completely remove it from the production CSS.

* [`tailwindlabs/tailwindcss` #16900: Removing/Disable an existing @custom-variant](https://github.com/tailwindlabs/tailwindcss/discussions/16900)
