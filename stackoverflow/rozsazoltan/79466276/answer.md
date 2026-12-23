# Stack Overflow Question 79466276 — Answers

- Question ID: 79466276
- Question title: Tailwind v4 CSS Variables Not Recognized when bundled
- Question URL: https://stackoverflow.com/questions/79466276/tailwind-v4-css-variables-not-recognized-when-bundled
- Question author: Tomas Duarte
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79467045
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79466276/tailwind-v4-css-variables-not-recognized-when-bundled/79467045#79467045
- Question author: Tomas Duarte

### Answer Markdown

In a CSS-first configuration, the `--color` prefix/namespace should be used to declare colors:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-brand-orange-900: hsla(38, 96%, 45%, 1);
      --color-brand-orange-500: hsla(38, 93%, 50%, 1);
      --color-brand-orange-100: hsla(38, 90%, 85%, 1);
    }
    </style>

    <input
      class="
        bg-brand-orange-900 hover:bg-brand-orange-100/50 focus:bg-brand-orange-100
        text-brand-orange-100 hover:text-brand-orange-900/50 focus:text-brand-orange-500
        p-4
      "
      value="Example Text"
    >

<!-- end snippet -->


|Namespace|Utility classes|
|---|---|
|`--color-*`|Color utilities like `bg-red-500`, `text-sky-300`, and many more|

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces)
