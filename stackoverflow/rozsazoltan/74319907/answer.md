# Stack Overflow Question 74319907 — Answers

- Question ID: 74319907
- Question title: Extending Tailwind "modes" alongside dark mode
- Question URL: https://stackoverflow.com/questions/74319907/extending-tailwind-modes-alongside-dark-mode
- Question author: Ross
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79798616
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/74319907/extending-tailwind-modes-alongside-dark-mode/79798616#79798616
- Question author: Ross

### Answer Markdown

## TailwindCSS v4

Starting from TailwindCSS v4, JS-based configuration is no longer necessary. 

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)

### Custom variants

The centralization of `dark` property is removed, and the new CSS-first declaration makes it clear that we will be able to create an unlimited number of variants even without a custom plugin.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive)
* [How to declare custom colors for more themes (e.g. for `dark:` variant)](https://stackoverflow.com/a/79499827/15167500)

### Example with `@layer theme` and `@variant`

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive)
* [In v3, using `:root` was sufficient - so from v4 why do I now need to use both `@theme` and `@layer theme`? - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/q/79691837/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('#toggle-dark').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      document.documentElement.classList.remove('coffee');
    });

    document.querySelector('#toggle-coffee').addEventListener('click', () => {
      document.documentElement.classList.toggle('coffee');
      document.documentElement.classList.remove('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));
    @custom-variant coffee (&:where(.coffee, .coffee *));

    @theme {
      --color-pink: #eb6bd8;
      --color-tsunami: #77b4ea;
    }

    @layer theme {
      :root, :host {
        @variant dark {
          --color-pink: #8e0d7a;
          --color-tsunami: #0d84ec;
        }
        
        @variant coffee {
          --color-pink: #a67ca8;
          --color-tsunami: #b57913;
        }
      }
    }
    </style>

    <div class="mb-4">
      <button id="toggle-dark" class="px-4 py-2 bg-sky-600 hover:bg-sky-950 text-white cursor-pointer rounded-lg">Toggle Dark</button>
      <button id="toggle-coffee" class="px-4 py-2 bg-amber-600 hover:bg-amber-950 text-white  cursor-pointer rounded-lg">Toggle Coffee</button>
    </div>

    <button class="size-20 bg-pink dark:text-white coffee:text-amber-50">Hello World</button>
    <div class="w-50 h-12 bg-tsunami dark:text-white coffee:text-orange-200">
      Lorem Ipsum
    </div>

<!-- end snippet -->

### Assigning multiple colors to a single color namespace 

But with a trick similar to `light-dark()`, we could even declare it like this:

* [Declare custom colors with `light-dark()`](https://stackoverflow.com/a/79740843/15167500)
* [How to declare multiple colors for different themes in a single place, similar to `light-dark()`](https://stackoverflow.com/a/79741037/15167500)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('#toggle-dark').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      document.documentElement.classList.remove('coffee');
    });

    document.querySelector('#toggle-coffee').addEventListener('click', () => {
      document.documentElement.classList.toggle('coffee');
      document.documentElement.classList.remove('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));
    @custom-variant coffee (&:where(.coffee, .coffee *));

    /* NOTE: It still works starting from Chrome 111 and Safari 16.4. */
    @theme inline {
      --color-pink:
        var(--tw-light, #eb6bd8)
        var(--tw-dark, #8e0d7a)
        var(--tw-coffee, #a67ca8);
      --color-tsunami:
        var(--tw-light, #77b4ea)
        var(--tw-dark, #0d84ec)
        var(--tw-coffee, #b57913);
    }

    * {
      color-scheme: light;
      --tw-light: initial;
      --tw-dark: ;
      --tw-coffee: ;
      
      @variant dark {
        color-scheme: dark;
        --tw-light: ;
        --tw-dark: initial;
        --tw-coffee: ;
      }
      
      @variant coffee {
        /* You can keep the value on "light" or "dark" as needed. */
        /* color-scheme: coffee; is invalid. */
        /* https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme#syntax */
        color-scheme: light;
        --tw-light: ;
        --tw-dark: ;
        --tw-coffee: initial;
      }
    }
    </style>

    <div class="mb-4">
      <button id="toggle-dark" class="px-4 py-2 bg-sky-600 hover:bg-sky-950 text-white cursor-pointer rounded-lg">Toggle Dark</button>
      <button id="toggle-coffee" class="px-4 py-2 bg-amber-600 hover:bg-amber-950 text-white  cursor-pointer rounded-lg">Toggle Coffee</button>
    </div>

    <button class="size-20 bg-pink dark:text-white coffee:text-amber-50">Hello World</button>
    <div class="w-50 h-12 bg-tsunami dark:text-white coffee:text-orange-200">
      Lorem Ipsum
    </div>

<!-- end snippet -->
