# Stack Overflow Question 60854215 — Answers

- Question ID: 60854215
- Question title: How to use local font family with TailwindCSS
- Question URL: https://stackoverflow.com/questions/60854215/how-to-use-local-font-family-with-tailwindcss
- Question author: Question3r
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79842832
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/60854215/how-to-use-local-font-family-with-tailwindcss/79842832#79842832
- Question author: Question3r

### Answer Markdown

Basically, even from TailwindCSS v4 onward - as with any local font - the `@font-face` declaration is required. In addition, you can pass the font name to certain `font-*` utilities using the `@theme` directive. The name specified in `@font-face` can be any name you choose; it only affects how you will later reference the `@font-face` `src` in `font-family`.

```css
@font-face {
  font-family: 'YourCustomFontNameHere';
  src: url('/path/to/fonts/custom-font.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
}

@theme {
  --font-custom: 'YourCustomFontNameHere', sans-serif;
}
```

* [Custom @font-face Font Ignored by Tailwind CSS v4 with Vite and React](https://stackoverflow.com/a/79575119/15167500)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    /* Still, I'll show an example using a font that's available online. */
    @import url('https://fonts.cdnfonts.com/css/playground');

    /* Note: The font won't work here due to the absence of an online TTF file. */
    @font-face {
      font-family: 'RetroGamingFont';
      src: url('/fonts/RetroGaming.ttf') format('truetype');
      font-weight: normal;
      font-style: normal;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import 'tailwindcss';

    @theme {
      --font-retro: 'RetroGamingFont', sans-serif;
      --font-playground: 'Playground', monospace;
      --color-clifford: #da373d;
    }
    </style>

    <h1 class="font-retro text-clifford text-3xl font-bold underline">
      Hello world with Retro!
    </h1>

    <h1 class="font-playground text-clifford text-3xl font-bold underline">
      Hello world with Playground!
    </h1>

<!-- end snippet -->
