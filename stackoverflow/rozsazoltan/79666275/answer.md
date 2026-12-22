# Stack Overflow Question 79666275 — Answers

- Question ID: 79666275
- Question title: Theme can't use naming like "--color-0507EB"
- Question URL: https://stackoverflow.com/questions/79666275/theme-cant-use-naming-like-color-0507eb
- Question author: Maulana Rahman Nur
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79666383
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79666275/theme-cant-use-naming-like-color-0507eb/79666383#79666383
- Question author: Maulana Rahman Nur

### Answer Markdown

The example mentioned in the question suggests a behavior that is no longer present even in the v3 documentation, and as such, its deprecation was to be expected.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            'custom-name-here': '#0507EB',
          },
        },
      },
    }


<!-- language: lang-css -->

    :root {
      --my-custom-color: #0507EB;
    }


<!-- language: lang-html -->

    TailwindCSS v3 examples
    <script src="https://cdn.tailwindcss.com"></script>

    <div class="text-0507EB">Hello World (not working, wrong syntax)</div>
    <div class="text-[#0507EB]">Hello World (expected result by arbitrary value)</div>
    <div class="text-custom-name-here">Hello World (expected result by custom color name)</div>
    <div class="text-[var(--my-custom-color)]">Hello World (expected result by CSS variable)</div>


<!-- end snippet -->

In TailwindCSS, custom colors (without arbitrary values) must always be declared. If you don’t want to declare them, you’re forced to use arbitrary values (but this was already the case in v3). In v4, tailwind.config.js has been removed, so in a CSS-first configuration, you can declare your custom colors like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --my-custom-color: #0507EB;
    }

<!-- language: lang-html -->

    TailwindCSS v4 examples
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-custom-name-here: #0507EB;
    }
    </style>

    <div class="text-0507EB">Hello World (not working, wrong syntax)</div>
    <div class="text-[#0507EB]">Hello World (expected result by arbitrary value)</div>
    <div class="text-custom-name-here">Hello World (expected result by custom color name)</div>
    <div class="text-(--my-custom-color)">Hello World (expected result by CSS variable)</div>

<!-- end snippet -->

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
* [Dynamic custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79620985/15167500) - StackOverflow
