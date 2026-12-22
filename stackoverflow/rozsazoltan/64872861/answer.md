# Stack Overflow Question 64872861 — Answers

- Question ID: 64872861
- Question title: How to use CSS variables with Tailwind CSS
- Question URL: https://stackoverflow.com/questions/64872861/how-to-use-css-variables-with-tailwind-css
- Question author: Armando Guarino
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79546876
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64872861/how-to-use-css-variables-with-tailwind-css/79546876#79546876
- Question author: Armando Guarino

### Answer Markdown

### TailwindCSS v4

Since TailwindCSS v4, the legacy JavaScript-based configuration has been removed, and by default, a CSS-first configuration is available, where custom styles can be specifically declared in the CSS using the `@theme { ... }` syntax.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [TailwindCSS v4 variables not recognized when bundled](https://stackoverflow.com/a/79467045/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-primary: #fff;
      --color-secondary: #000;
      --color-primary-500: #0e70ed;
      --color-primary-600: #0552b3;
    }
    </style>

    <div class="bg-secondary text-primary">
      Lorem Ipsum
    </div>
    <div class="bg-primary-500 text-white">
      Lorem Ipsum
    </div>
    <div class="text-primary-600">
      Lorem Ipsum
    </div>

<!-- end snippet -->

And with pre-declared CSS variables:

* [Browser support](https://tailwindcss.com/docs/compatibility#browser-support) - TailwindCSS v4 Docs
* [Simplified variable colors](https://v3.tailwindcss.com/docs/v4-beta#simplified-variable-colors) - TailwindCSS v4 Beta
* [Referencing in CSS](https://tailwindcss.com/docs/colors#referencing-in-css) - TailwindCSS v4 Docs
* [`--alpha()` function](https://tailwindcss.com/docs/functions-and-directives#alpha-function) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --primary: #fff;
      --secondary: #000;
      --blue-1: #0e70ed;
      --blue-2: #0552b3;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      --color-primary: var(--primary);
      --color-secondary: var(--secondary);
      --color-primary-500: var(--blue-1);
      --color-primary-600: var(--blue-2);
    }
    </style>

    <div class="bg-secondary text-primary">
      Lorem Ipsum
    </div>
    <div class="bg-primary-500 text-white">
      Lorem Ipsum
    </div>
    <div class="text-primary-600">
      Lorem Ipsum
    </div>

<!-- end snippet -->

And TailwindCSS color reference using `var()`:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-primary: #fff;
      --color-secondary: #000;
      --color-primary-500: #0e70ed;
      --color-primary-600: #0552b3;
    }

    div {
      background-color: var(--color-secondary);
      color: var(--color-primary);
    }

    button {
      color: var(--color-primary-600);
    }
    </style>

    <div>
      Lorem Ipsum
    </div>
    <div style="background-color: var(--color-primary-600);">
      Lorem Ipsum
    </div>
    <button>
      Lorem Ipsum
    </button>

<!-- end snippet -->

Related for v4 theme handling:
* [**How to use custom color themes in TailwindCSS v4**](https://stackoverflow.com/a/79499827/15167500)
* [Or with `light-dark()` ](https://stackoverflow.com/a/79740843/15167500)
* [Or `var(--tw-light, ...) var(--tw-dark, ...)`](https://stackoverflow.com/a/79741037/15167500)
* [**How to override theme variables in TailwindCSS v4** - @theme vs @layer theme vs :root](https://stackoverflow.com/a/79691838/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
* [**Should I use `@theme` or `@theme inline`?**](https://stackoverflow.com/a/79705934/15167500)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

### TailwindCSS v3

With TailwindCSS v3, if you only use the variables natively, the alpha-value that ensures transparency cannot take effect.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            background: "var(--background)",
            foreground: "var(--foreground)",
          }
        }
      }
    }


<!-- language: lang-css -->

    :root {
      --background: oklch(1 0.37 29.23);
      --foreground: oklch(0.89 0.0691 52.94);
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="bg-background text-foreground h-10 w-10 border-2 border-black inline-block">A</div>
    <div class="bg-background/50 text-foreground/50 h-10 w-10 border-2 border-black inline-block">A</div>

<!-- end snippet -->

That's why a color declaration like this is needed:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            background: "color-mix(in hsl, var(--background) calc(100% * <alpha-value>), transparent)",
            foreground: "color-mix(in hsl, var(--foreground) calc(100% * <alpha-value>), transparent)",
          }
        }
      }
    }

<!-- language: lang-css -->

    :root {
      --background: oklch(1 0.37 29.23);
      --foreground: oklch(0.89 0.0691 52.94);
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="bg-background text-foreground h-10 w-10 border-2 border-black inline-block">A</div>
    <div class="bg-background/50 text-foreground/50 h-10 w-10 border-2 border-black inline-block">A</div>

<!-- end snippet -->
