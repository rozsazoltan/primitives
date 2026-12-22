# Stack Overflow Question 67276977 — Answers

- Question ID: 67276977
- Question title: Can tailwind colors be referenced from CSS?
- Question URL: https://stackoverflow.com/questions/67276977/can-tailwind-colors-be-referenced-from-css
- Question author: Naresh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79544850
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/67276977/can-tailwind-colors-be-referenced-from-css/79544850#79544850
- Question author: Naresh

### Answer Markdown

In fact! Since TailwindCSS v4, the legacy JavaScript-based configuration has been removed, and by default, a CSS-first configuration is available, where custom styles can be specifically declared in the CSS using the `@theme { ... }` syntax.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [TailwindCSS v4 variables not recognized when bundled](https://stackoverflow.com/a/79467045/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-primary-500: #0e70ed;
      --color-primary-600: #0552b3;
    }
    </style>

    <div class="bg-primary-500 text-white">
      Lorem Ipsum
    </div>
    <div class="text-primary-600">
      Lorem Ipsum
    </div>

<!-- end snippet -->

And with pre-declared CSS variables:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --blue-1: #0e70ed;
      --blue-2: #0552b3;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-primary-500: var(--blue-1);
      --color-primary-600: var(--blue-2);
    }
    </style>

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
      --color-primary-500: #0e70ed;
      --color-primary-600: #0552b3;
    }

    div {
      background-color: var(--color-red-300);
      color: var(--color-red-800);
    }
    button {
      color: var(--color-primary-600);
    }
    </style>

    <div>
      Lorem Ipsum
    </div>
    <button>
      Lorem Ipsum
    </button>

<!-- end snippet -->
