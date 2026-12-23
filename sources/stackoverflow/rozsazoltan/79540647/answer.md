# Stack Overflow Question 79540647 — Answers

- Question ID: 79540647
- Question title: How to define custom colors and use them in dark, light mode without using :dark?
- Question URL: https://stackoverflow.com/questions/79540647/how-to-define-custom-colors-and-use-them-in-dark-light-mode-without-using-dark
- Question author: Mourya Pranay
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79540750
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79540647/how-to-define-custom-colors-and-use-them-in-dark-light-mode-without-using-dark/79540750#79540750
- Question author: Mourya Pranay

### Answer Markdown

### TailwindCSS v4

From TailwindCSS v4 onwards, you can customize color appearance for any `dark:` variant using `@variant dark`. See `bg-pink` in my example.

* [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs
* [How to manually toggle dark mode in TailwindCSS v4](https://stackoverflow.com/a/79478827/15167500) - StackOverflow
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
* [TailwindCSS v4 dark theme by class not working without dark tag](https://stackoverflow.com/a/79487205/15167500) - StackOverflow
* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs
* [Adding custom variants](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants)- TailwindCSS v4 Docs
* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs - CSS-first configuration

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    /* changed the behavior of dark: (default: based on prefers-color-scheme) to work based on the presence of the .dark parent class */
    @custom-variant dark (&:where(.dark, .dark *));

    @theme {
      --color-pink: #eb6bd8;
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --color-pink: #8e0d7a;
        }
      }
    }
    </style>

    <button class="size-20 bg-pink dark:text-white">Click Here</button>
    <div class="w-50 h-12 bg-purple-200 dark:bg-purple-900 dark:text-white">
      Lorem Ipsum
    </div>

<!-- end snippet -->

Additionally, without JS, it's possible to detect whether the system prefers light or dark mode by default, and integrate this into the `dark:` variant behavior. For this, your light/dark toggle needs to support three states: system/light/dark. You'll also need an extra `.system` class, but the `dark:` variant can work the same way with both `.system` and `.dark` classes:

* [Manual dark mode toggle, but by default it should follow the system scheme](https://stackoverflow.com/q/79830580/15167500)

### TailwindCSS v3

Before v4, in v3, this was only possible if you explicitly knew how to declare `dark:`, which was typically done with `.dark { ... }`. See `bg-pink` in my example.

* [Toggling dark mode manually](https://v3.tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v3 Docs
* [Extending the default theme](https://v3.tailwindcss.com/docs/theme#extending-the-default-theme) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      darkMode: 'class', // from v3.4.1 can use 'selector' instead of this
      theme: {
        extend: {
          colors: {
            pink: 'var(--color-pink)',
          },
        },
      },
    };

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <style type="text/tailwindcss">
    :root {
      --color-pink: #eb6bd8;
    }

    .dark:root {
      --color-pink: #8e0d7a;
    }
    </style>

    <button class="size-20 bg-pink dark:text-white">Click Here</button>
    <div class="w-50 h-12 bg-purple-200 dark:bg-purple-900 dark:text-white">
      Lorem Ipsum
    </div>

<!-- end snippet -->
