# Stack Overflow Question 79742245 — Answers

- Question ID: 79742245
- Question title: How can I reference `@theme` values without using variables, by reusing the value statically?
- Question URL: https://stackoverflow.com/questions/79742245/how-can-i-reference-theme-values-without-using-variables-by-reusing-the-valu
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79742246
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79742245/how-can-i-reference-theme-values-without-using-variables-by-reusing-the-valu/79742246#79742246
- Question author: rozsazoltan

### Answer Markdown

If you want to use hardcoded CSS instead of a variable in a given place, use TailwindCSS's built-in `theme()` CSS function for that:

* [Using the `theme()` function](https://tailwindcss.com/docs/upgrade-guide#using-the-theme-function)
* [`theme()` function](https://tailwindcss.com/docs/functions-and-directives#theme-function)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      --color-clifford: #da373d;
    }

    @layer components {
      .example {
        margin: --spacing(4);
        width: --spacing(64);
        height: --spacing(16);
        background-color: theme(--color-clifford); /* instead of var(--color-clifford) */
      }
    }
    </style>

    <div class="example">Hello World by Component</div>
    <div class="m-4 w-64 h-16 bg-clifford">Hello World by Utilities</div>

<!-- end snippet -->

**Generated CSS** (check yourself: [Playground](https://play.tailwindcss.com/xaZIfeblM1?file=css))

```css
.example {
  background-color: #da373d; /* what expected */
}

.bg-clifford {
  background-color: #da373d;
}
```

**Important**: However, keep in mind that unlike `var()`, `theme()` can only be used statically. This means that at build time, Tailwind detects `theme(--color-clifford)` in the source file and replaces it with the corresponding color code in the generated CSS, but afterwards it in no way behaves like `var()`.
