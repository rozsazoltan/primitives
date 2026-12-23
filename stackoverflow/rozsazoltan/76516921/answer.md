# Stack Overflow Question 76516921 — Answers

- Question ID: 76516921
- Question title: How to get TailwindCSS in HTML instead of Node.js
- Question URL: https://stackoverflow.com/questions/76516921/how-to-get-tailwindcss-in-html-instead-of-node-js
- Question author: Mateo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76516937
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76516921/how-to-get-tailwindcss-in-html-instead-of-node-js/76516937#76516937
- Question author: Mateo

### Answer Markdown

### From TailwindCSS v4

* [Get started with TailwindCSS - Play CDN](https://tailwindcss.com/docs/installation/play-cdn) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <!-- need include <script> to <head> (read docs) -->
    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <!-- can configure -->
    <style type="text/tailwindcss">
    @theme {
      --color-clifford: #f9faf1;
    }
    </style>

    <!-- use -->
    <h1 class="text-3xl font-bold underline text-clifford bg-red-500">
      Hello world!
    </h1>

<!-- end snippet -->

### Until TailwindCSS v3

Please note that if you're not generating CSS using node.js, postcss, or the tailwind-cli, and you're only applying a pre-built default Tailwind CSS file, you won't have the opportunity to take advantage of the benefits of Tailwind CSS beyond the default available classes and define your own classes using Tailwind.

* [Get started with TailwindCSS - Play CDN](https://v3.tailwindcss.com/docs/installation/play-cdn) - TailwindCSS v3 Docs
* [What's CDN](https://developer.mozilla.org/en-US/docs/Glossary/CDN) - MDN Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    // can configure
    tailwind.config = {}

<!-- language: lang-html -->

    <!-- need include <script> to <head> (read docs) -->
    <script src="https://cdn.tailwindcss.com"></script>

    <!-- use -->
    <h1 class="text-3xl font-bold underline text-clifford bg-red-500">
      Hello world!
    </h1>

<!-- end snippet -->
