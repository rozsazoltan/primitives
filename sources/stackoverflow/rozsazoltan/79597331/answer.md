# Stack Overflow Question 79597331 — Answers

- Question ID: 79597331
- Question title: How to use hsl() function in tailwind @theme directive
- Question URL: https://stackoverflow.com/questions/79597331/how-to-use-hsl-function-in-tailwind-theme-directive
- Question author: Skunka
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79597344
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79597331/how-to-use-hsl-function-in-tailwind-theme-directive/79597344#79597344
- Question author: Skunka

### Answer Markdown

You can also declare the darken and lighten colors under the `--color-*` namespace like this:

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      /* Colors */
      --color-primary: #006fa0;

      /* Darken colors */
      --color-primary-darken: hsl(from var(--color-primary) h s calc(l - 5));

      /* Lighten colors */
      --color-primary-lighten: hsl(from var(--color-primary) h s calc(l + 5));
    }
    </style>

    <div class="w-full h-8 bg-primary text-white">primary</div>
    <div class="w-full h-8 bg-primary-darken text-white">primary-darken</div>
    <div class="w-full h-8 bg-primary-lighten text-white">primary-lighten</div>

<!-- end snippet -->
