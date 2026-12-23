# Stack Overflow Question 79739829

- Question ID: 79739829
- Title: How can I safely introduce the use of `light-dark()` without increasing the minimum browser version requirement?
- URL: https://stackoverflow.com/questions/79739829/how-can-i-safely-introduce-the-use-of-light-dark-without-increasing-the-mini
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Using `light-dark()` would be appealing to me, but it is part of the 2024 baseline and somewhat raises the minimum browser version requirement set by TailwindCSS v4 - which is already high - originally targeting the 2023 baseline.

* https://tailwindcss.com/docs/compatibility (Baseline 2023)
* https://caniuse.com/?search=light-dark (Baseline 2024)

Required minimum browser versions:

|Tailwind CSS v4 (without `light-dark()`)|with `light-dark()`||
|---|---|---|
|Chrome 111|Chrome 123|(+)|
|Safari 16.4|Safari 17.5|(+)|
|Firefox 128|Firefox 128|(=)|

* https://caniuse.com/usage-table

The LightningCSS engine that TailwindCSS v4 uses under the hood provides a solution for a polyfill-like replacement of `light-dark()` with some extra manual code.

* [LightningCSS transpilation: `light-dark()` color function](https://lightningcss.dev/transpilation.html#light-dark()-color-function)

However, for compatibility reasons, TailwindCSS has simply disabled the use of this feature here.

* [TailwindCSS's list of excluded LightningCSS features](https://github.com/tailwindlabs/tailwindcss/blob/7779d3d080cae568c097e87b50e4a730f4f9592b/packages/%40tailwindcss-node/src/optimize.ts#L47)
* [`tailwindlabs/tailwindcss` issue #15438 - [v4] light-dark is broken in optimized build](https://github.com/tailwindlabs/tailwindcss/issues/15438)

How can I still use `light-dark()` without increasing the minimum browser version requirement, even without relying on this feature?

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));

    @theme {
      --color-primary: light-dark(#da373d, #fd96b0);
    }

    * {
      color-scheme: light; /* apply "light" (first) color from light-dark() */
      
      @variant dark {
        color-scheme: dark; /* apply "dark" (second) color from light-dark() */
      }
    }
    </style>

    <h1 class="m-4 text-primary text-3xl font-bold underline text-clifford">
      Hello world!
    </h1>

    <button class="m-4 px-4 py-2 bg-sky-700 hover:bg-sky-950 text-sky-50 rounded-md cursor-pointer">Toggle Light/Dark</button>

<!-- end snippet -->

It works, but for the reasons detailed in the question, it increases the minimum browser version requirements.

For the reasons described above, the code snippet only works on _Chrome 123+_ and _Safari 17.5+_. However, I'd like an alternative so that I don't have to target these versions, but instead align with the _Chrome 111+_ and _Safari 16.4+_ versions preferred by v4.

The goal is to be able to declare the light and dark `color-scheme` values in a single line, similar to `light-dark()`, so that both can be seen at once in one line.

**Note**: I like the `light-dark()` solution, but I don't want to impose Baseline 2024 browser requirements on my project, as this could potentially cause me to lose visitors.
