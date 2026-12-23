# Stack Overflow Question 79487101 — Answers

- Question ID: 79487101
- Question title: TailwindCSS v4 dark theme by class not working without dark tag
- Question URL: https://stackoverflow.com/questions/79487101/tailwindcss-v4-dark-theme-by-class-not-working-without-dark-tag
- Question author: pierre.b
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79487340
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79487101/tailwindcss-v4-dark-theme-by-class-not-working-without-dark-tag/79487340#79487340
- Question author: pierre.b

### Answer Markdown

Basically, [Wongjn has already answered the question](https://stackoverflow.com/a/79487205/15167500), but I would like to draw attention to the use of `@variant dark`.

With `@variant`, you don't need to update the code if, for example, in the future you no longer want to identify dark mode as `.dark`. So, if you modify the `@custom-variant` setting, this will automatically take effect in the `@variant`.

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4.0.9"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));

    @theme {
      --color-bgContrast: #f9f9f9;
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --color-bgContrast: #66C8B6;
        }
      }
    }
    </style>

    <button class="grid place-items-center size-20 bg-bgContrast">Toggle</button>

<!-- end snippet -->

And if change rule of dark mode:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('new-dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4.0.9"></script>
    <style type="text/tailwindcss">
    /* changed classname from .dark to .new-dark */
    @custom-variant dark (&:where(.new-dark, .new-dark *));

    @theme {
      --color-bgContrast: #f9f9f9;
    }

    @layer theme {
      :root, :host {
        /* working without modification */
        @variant dark {
          --color-bgContrast: #66C8B6;
        }
      }
    }
    </style>

    <button class="grid place-items-center size-20 bg-bgContrast">Toggle</button>

<!-- end snippet -->

Additionally, without JS, it's possible to detect whether the system prefers light or dark mode by default, and integrate this into the `dark:` variant behavior. For this, your light/dark toggle needs to support three states: system/light/dark. You'll also need an extra `.system` class, but the `dark:` variant can work the same way with both `.system` and `.dark` classes:

* [Manual dark mode toggle, but by default it should follow the system scheme](https://stackoverflow.com/q/79830580/15167500)
