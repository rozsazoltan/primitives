# Stack Overflow Question 79566452 — Answers

- Question ID: 79566452
- Question title: TailwindCSS v4 not picking classes
- Question URL: https://stackoverflow.com/questions/79566452/tailwindcss-v4-not-picking-classes
- Question author: Sabeer Waqas
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79566510
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79566452/tailwindcss-v4-not-picking-classes/79566510#79566510
- Question author: Sabeer Waqas

### Answer Markdown

You're using the `@theme` directive incorrectly. It's primarily intended for registering new values into predefined namespaces. You can find the list of available namespaces here:

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

```css
@theme {
  --color-mint-500: oklch(0.72 0.11 178);
}
```

Additional components can be added using the `@utility` directive.

* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs 

You can't reference class names with `@reference`; that directive is meant for cases where you want to use TailwindCSS inside a `<style>` tag within a Vue or Svelte file. Instead, you can reference class names using `@apply`:

* [`@reference` directive](https://tailwindcss.com/docs/functions-and-directives#reference-directive) - TailwindCSS v4 Docs
* [`@apply` directive](https://tailwindcss.com/docs/functions-and-directives#apply-directive) - TailwindCSS v4 Docs

```css
/* Added custom components by utility directive */
@utility link {
  @apply text-gray-600 hover:text-primary-500 font-medium transition-colors duration-200;
}
```

### Example with your code

In `@theme`, you need to declare the `primary-500` and `primary-600` colors so you can later use them as `text-primary-500` and `text-primary-600`.

`@theme` is used to define values, while `@utility` is for styling complete components.

You only need `@reference` if you need to reference utilities outside of CSS files (for example, when using `@apply` in a Vue or Svelte file).

You can reference class names using `@apply`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* Declare TailwindCSS */
    @import "tailwindcss";

    /* Declare custom colors, fonts, and breakpoints; etc. */
    @theme {
      --color-primary-500: oklch(0.7 0.1 84);
      --color-primary-600: oklch(0.7 0.1 84);
      --color-mint-500: oklch(0.72 0.11 178);
    }

    /* Declare custom components */
    @utility h1 {
      @apply text-4xl md:text-5xl font-bold text-gray-900;
    }

    @utility h2 {
      @apply text-3xl md:text-4xl font-bold text-gray-900;
    }

    @utility h3 {
      @apply text-2xl md:text-3xl font-bold text-gray-900;
    }

    @utility h4 {
      @apply text-xl md:text-2xl font-semibold text-gray-900;
    }

    @utility h5 {
      @apply text-lg md:text-xl font-semibold text-gray-900;
    }

    @utility h6 {
      @apply text-base md:text-lg font-semibold text-gray-900;
    }

    @utility subtitle {
      @apply text-xl text-gray-600;
    }

    @utility body {
      @apply text-base text-gray-700;
    }

    @utility body-sm {
      @apply text-sm text-gray-700;
    }

    @utility caption {
      @apply text-sm text-gray-500;
    }

    /* Links */
    @utility link {
      @apply text-gray-600 hover:text-primary-500 font-medium duration-200;
    }

    @utility link-muted {
      @apply text-gray-500 hover:text-gray-700 duration-200;
    }

    @utility link-primary {
      @apply text-primary-500 hover:text-primary-600 font-medium duration-200;
    }

    @utility link-underline {
      @apply text-gray-600 hover:text-primary-500 underline duration-200;
    }

    /* Spacing */
    @utility section {
      @apply py-20;
    }

    @utility container-padded {
      @apply container mx-auto px-4;
    }

    /* Buttons */
    @utility btn {
      @apply px-6 py-3 rounded-lg font-medium transition-colors text-center inline-block;
    }

    @utility btn-sm {
      @apply px-4 py-2 rounded-lg font-medium transition-colors text-center inline-block text-sm;
    }

    @utility btn-lg {
      @apply px-8 py-4 rounded-lg font-medium transition-colors text-center inline-block text-lg;
    }

    @utility btn-primary {
      @apply bg-primary-500 text-white hover:bg-primary-600;
    }

    @utility btn-secondary {
      @apply bg-white text-primary-500 border border-primary-500 hover:bg-gray-50;
    }

    @utility btn-white {
      @apply bg-white text-primary-500 hover:bg-gray-100;
    }

    @utility btn-outline {
      @apply bg-transparent text-white border border-white hover:bg-primary-600;
    }

    @utility card {
      @apply bg-white rounded-lg shadow-sm overflow-hidden;
    }

    @utility card-hover {
      @apply transition-all duration-300 hover:shadow-md;
    }

    @utility feature-card {
      @apply bg-gray-50 p-8 rounded-lg;
    }

    @utility feature-icon {
      @apply text-primary-500 mb-4 h-12 w-12;
    }

    @utility hero-section {
      @apply bg-gradient-to-b from-white to-gray-50;
    }

    @utility section-title-container {
      @apply text-center mb-16;
    }

    @utility cta-section {
      @apply bg-primary-500 text-white;
    }
    </style>

    <div class="h1">Example h1 Component</class>
    <div class="h2">Example h2 Component</class>
    <div class="btn text-mint-500">Example Btn Component with text-mint-500</class>

<!-- end snippet -->

Related useful questions:
* [How to use custom color themes in TailwindCSS v4 with `@theme`](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
* [TailwindCSS v4 responsive and custom CSS not applied - informations from `@utility`](https://stackoverflow.com/a/79560415/15167500) - StackOverflow
* [How do I use tailwindcss @apply directive inside a svelte component <style> - When and how use `@reference`](https://stackoverflow.com/a/79545120/15167500) - StackOverflow
* [What is the purpose of the Tailwind @layer directive? - Information from `@apply`](https://stackoverflow.com/a/79558193/15167500) - StackOverflow
