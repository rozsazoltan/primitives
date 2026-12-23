# Stack Overflow Question 79742245

- Question ID: 79742245
- Title: How can I reference `@theme` values without using variables, by reusing the value statically?
- URL: https://stackoverflow.com/questions/79742245/how-can-i-reference-theme-values-without-using-variables-by-reusing-the-valu
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

If I reference variables in CSS in a nested way using the `var()` CSS function, it cannot properly track changes to the original variable. Is there a way in TailwindCSS to reference a value declared in `@theme` without using `var()`, so that the value is statically written into the desired place without relying on a variable?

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
        background-color: var(--color-clifford);
      }
    }
    </style>

    <div class="example">Hello World by Component</div>
    <div class="m-4 w-64 h-16 bg-clifford">Hello World by Utilities</div>

<!-- end snippet -->

**Generated CSS** (check yourself: [Playground](https://play.tailwindcss.com/XQxG7GOWsE?file=css))

In the case of a component, the `background-color` is not a hardcoded static value but a variable:
```css
.example {
  background-color: var(--color-clifford);
}
```

Whereas in the case of the `bg-clifford` utility, the hardcoded value is used as clarified in the question:
```css
.bg-clifford {
  background-color: #da373d;
}
```

I would like my component to also use the hardcoded value, and the expected generated CSS should look like this:
```css
.example {
  background-color: #da373d; /* instead of var(--color-clifford) */
}

.bg-clifford {
  background-color: #da373d;
}
```
