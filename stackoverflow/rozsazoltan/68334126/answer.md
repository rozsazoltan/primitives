# Stack Overflow Question 68334126 — Answers

- Question ID: 68334126
- Question title: How to set correct shadow-color inside config to be rendered as RGB/RGBA?
- Question URL: https://stackoverflow.com/questions/68334126/how-to-set-correct-shadow-color-inside-config-to-be-rendered-as-rgb-rgba
- Question author: Ihar Aliakseyenka
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79559212
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/68334126/how-to-set-correct-shadow-color-inside-config-to-be-rendered-as-rgb-rgba/79559212#79559212
- Question author: Ihar Aliakseyenka

### Answer Markdown

In both v3 and v4, it is possible to define custom colors for shadows, regardless of their size:

* [Setting the shadow color](https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-primary: rgb(225, 48, 48);
    }
    </style>

    <div class="w-32 h-32 shadow-2xl shadow-primary/25">...</div>

<!-- end snippet -->

### TailwindCSS v4

Starting from v4, the CSS-first configuration has been introduced, where the shadow declaration looks like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-primary: rgb(225, 48, 48);
      --shadow-custom: 0 35px 60px -15px theme("colors.primary/.25");
    }
    </style>

    <div class="w-32 h-32 shadow-custom">...</div>

<!-- end snippet -->

Relying more on native CSS makes TailwindCSS faster; so recommends from starting from v4, it's enough to reference colors with `var(...)`. In a CSS-first configuration, it looks like this:

* [Using the `theme()` function](https://v3.tailwindcss.com/docs/v4-beta#using-the-theme-function) - TailwindCSS v4

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    :root {
      --primary: 225, 48, 48;
    }
    @theme {
      --color-primary: rgb(var(--primary));
      --shadow-custom: 0 35px 60px -15px rgba(var(--primary), .25);
    }
    </style>

    <div class="w-32 h-32 shadow-custom">...</div>

<!-- end snippet -->

### TailwindCSS v3

Several people have already pointed it out before me; the real issue lies in the CSS syntax. You passed a non-RGBA color into the `rgba(...)` CSS function. That's invalid syntax by definition, so it can't work.

As an alternative, you can declare `colors.primary` as an RGB/RGBA color from the start:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: 'var(--primary)',
          },
          boxShadow: {
            'custom': '0 35px 60px -15px rgba(var(--primary), .25)',
          },
        }
      }
    }

<!-- language: lang-css -->

    :root {
      --primary: 225, 48, 48;
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="w-32 h-32 shadow-custom">...</div>

<!-- end snippet -->

Or you can use the `theme(...)` function with the alpha-value feature:

* [Referencing other values](https://v3.tailwindcss.com/docs/theme#referencing-other-values) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: 'rgb(225, 48, 48)',
          },
          boxShadow: {
            'custom': '0 35px 60px -15px theme("colors.primary/.25")',
          },
        }
      }
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="w-32 h-32 shadow-custom">...</div>

<!-- end snippet -->
