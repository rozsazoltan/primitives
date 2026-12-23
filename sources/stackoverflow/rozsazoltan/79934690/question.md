# Stack Overflow Question 79934690

- Question ID: 79934690
- Title: How can I group Tailwind CSS v4 @variant rules?
- URL: https://stackoverflow.com/questions/79934690/how-can-i-group-tailwind-css-v4-variant-rules
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In Tailwind CSS v4, with the new CSS-first configuration, variants can be defined using `@variant {variant-name}`.

For example, a utility like this: `hover:not-focus:bg-sky-900`

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.2"></script>
    <style type="text/tailwindcss">
    .example {
      @apply size-32 bg-sky-300 hover:not-focus:bg-sky-900;
    }
    </style>

    <input class="example">

<!-- end snippet -->

can be expressed in CSS like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.2"></script>
    <style type="text/tailwindcss">
    .example {
      width: --spacing(32);
      height: --spacing(32);
      background-color: var(--color-sky-300);
      
      @variant hover {
        @variant not-focus {
          background-color: var(--color-sky-900);
        }
      }
    }
    </style>

    <input class="example">

<!-- end snippet -->

My question is: how can I group multiple variants together so I do not have to nest `@variant` rules inside each other? For example, is there a way to write something equivalent to `hover:not-focus:` as a single grouped variant?

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.2"></script>
    <style type="text/tailwindcss">
    .example {
      width: --spacing(32);
      height: --spacing(32);
      background-color: var(--color-sky-300);
      
      @variant hover:not-focus {
        background-color: var(--color-sky-900);
      }
    }
    </style>

    <input class="example" value="not working in v4.2">

<!-- end snippet -->
