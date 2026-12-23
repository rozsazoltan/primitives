# Stack Overflow Question 79688769 — Answers

- Question ID: 79688769
- Question title: How to handle variable mappings with Tailwind 4.*?
- Question URL: https://stackoverflow.com/questions/79688769/how-to-handle-variable-mappings-with-tailwind-4
- Question author: Tim
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79688787
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79688769/how-to-handle-variable-mappings-with-tailwind-4/79688787#79688787
- Question author: Tim

### Answer Markdown

Yes. Starting from v4, the use of preprocessors like Less, Sass, or Stylus is not recommended, and compatibility issues with them are not prioritized.

* [Deprecated: preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow

v4 introduced excellent new directives - including the `@utility` directive you mentioned.

* [Use `@utility` instead of `@layer utilities`](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) - TailwindCSS v3 to v4
* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Adding custom utilities](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-utilities) - TailwindCSS v4 Docs

And a few additional `@utility` examples:

* [Combining multiple utilities to avoid code duplication; attaching a prefix to --value due to utility name shortening](https://stackoverflow.com/a/79656982/15167500) - StackOverflow
* [How does Tailwind support writing-mode?](https://stackoverflow.com/a/79674329/15167500) - StackOverflow
* [How can overflow-clip-margin be implemented as a utility?](https://stackoverflow.com/a/79635952/15167500) - StackOverflow
* [How to stop TailwindCSS animation after a set time](https://stackoverflow.com/a/79570372/15167500) - StackOverflow

Additionally, you can create any JavaScript-based plugin for TailwindCSS and hook it in using the `@plugin` directive.

### Review your code

The specific code you used doesn't seem to align well with TailwindCSS. TailwindCSS declares and works with its own color palette. Just make sure to properly map the TailwindCSS colors using the `@theme` directive.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Default theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-danger: #de1f64;
    }
    </style>

    <div class="bg-danger text-white h-20 w-20">Danger (working)</div>
    <div class="bg-red-200 text-danger h-20 w-20">Danger (working)</div>

<!-- end snippet -->

Undocumented "utility-scoped" custom color namespaces:

* [Docs: PR #2178 - Document theme keys for property specific colors](https://github.com/tailwindlabs/tailwindcss.com/pull/2178) - GitHub
* [Docs: PR #2247 - Added docs for utility-scoped custom colors](https://github.com/tailwindlabs/tailwindcss.com/pull/2247) - GitHub

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --text-color-danger: #de1f64;
    }
    </style>

    <div class="bg-danger h-20 w-20">Danger (not working)</div>
    <div class="bg-red-200 text-danger h-20 w-20">Danger (working)</div>

<!-- end snippet -->

With your custom CSS variables:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --slug-danger: #de1f64;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      --text-color-danger: var(--slug-danger);
    }
    </style>

    <div class="bg-danger h-20 w-20">Danger (not working)</div>
    <div class="bg-red-200 text-danger h-20 w-20">Danger (working)</div>

<!-- end snippet -->
