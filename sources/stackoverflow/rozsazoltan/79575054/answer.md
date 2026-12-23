# Stack Overflow Question 79575054 — Answers

- Question ID: 79575054
- Question title: Custom @font-face Font Ignored by Tailwind CSS v4 with Vite and React
- Question URL: https://stackoverflow.com/questions/79575054/custom-font-face-font-ignored-by-tailwind-css-v4-with-vite-and-react
- Question author: Paul Martinez
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79575119
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79575054/custom-font-face-font-ignored-by-tailwind-css-v4-with-vite-and-react/79575119#79575119
- Question author: Paul Martinez

### Answer Markdown

### CSS-first configuration (recommended)

Starting with TailwindCSS v4, the use of tailwind.config.js has been discontinued. Instead, a CSS-first configuration approach has been introduced. In the CSS-first configuration, you can customize your settings using the `@theme` directive. Various namespaces are available for this purpose.

**Note**: _In this case, the `tailwind.config.js` file can be deleted._

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [How to use custom themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow

With the `--font-*` namespace, you can declare fonts.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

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

### Legacy JavaScript-based configuration

As an alternative, you can still use `tailwind.config.js` via the `@config` directive.

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

**./src/index.css**
```css
@import 'tailwindcss';

@config './../tailwind.config.js';

@font-face {
  font-family: 'RetroGamingFont';
  src: url('/fonts/RetroGaming.ttf') format('truetype');
  font-weight: normal;
  font-style: normal;
}
```

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      fontFamily: {
        'retro': ['RetroGamingFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

**Note**: _In this case, there's no need to declare `content` property. TailwindCSS v4 comes with automatic source detection._

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
