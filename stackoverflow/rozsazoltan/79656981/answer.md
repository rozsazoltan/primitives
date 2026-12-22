# Stack Overflow Question 79656981 — Answers

- Question ID: 79656981
- Question title: Combining multiple utilities to avoid code duplication; attaching a prefix to --value due to utility name shortening
- Question URL: https://stackoverflow.com/questions/79656981/combining-multiple-utilities-to-avoid-code-duplication-attaching-a-prefix-to
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79656982
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79656981/combining-multiple-utilities-to-avoid-code-duplication-attaching-a-prefix-to/79656982#79656982
- Question author: rozsazoltan

### Answer Markdown

### Utility with token

In the `@theme` directive, custom namespaces can be declared, which we can reference with tokens using the `--value()` function.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [Functional utilities by `--value`](https://tailwindcss.com/docs/adding-custom-styles#functional-utilities) - TailwindCSS v4 Docs

It's important to avoid using existing namespaces for such special cases. So, using the `--text-*` token is not reasonable since it's already reserved for other purposes.

* [`tailwindlabs/tailwindcss` #18250 - comment related to `--text`](https://github.com/tailwindlabs/tailwindcss/discussions/18250#discussioncomment-13397236) - GitHub

However, in this case, it's neither taken nor illogical to introduce a new `--transition-*` token. We can do this by listing key-value pairs inside the `@theme`. The key names will be decisive when we want to refer to these values.

* [`tailwindlabs/tailwindcss` #18250 - comment related to `--transition`](https://github.com/tailwindlabs/tailwindcss/discussions/18250#discussioncomment-13397271) - GitHub

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --transition-underline-offset: text-underline-offset;
      --transition-decoration-color: text-decoration-color;
      --transition-link: color, opacity, text-underline-offset, text-decoration-color;
    }

    @utility transition-* {
      transition-property: --value(--transition-*);
      transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
      transition-duration: var(--tw-duration, var(--default-transition-duration));
    }
    </style>

    <div class="
      underline underline-offset-2 hover:underline-offset-8
      transition-underline-offset
    ">
      Hello World with text-underline-offset
    </div>

    <div class="
      underline decoration-2 decoration-sky-500 hover:decoration-pink-500
      transition-decoration-color
    ">
      Hello World with text-decoration-color
    </div>

    <div class="
      opacity-50 hover:opacity-100 hover:text-pink-500 underline underline-offset-2 hover:underline-offset-8 decoration-2 decoration-sky-500 hover:decoration-pink-500
      transition-link
    ">
      Hello World with link
    </div>

<!-- end snippet -->

This way, we can also create transition groups under a unique name — for example, “link” — to which multiple properties can be listed, separated by commas.

### Arbitrary value

An alternative is to define rarely used cases with arbitrary values without creating a utility:

* [Arbitrary value](https://tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="
      underline underline-offset-2 hover:underline-offset-8
      transition-[text-underline-offset]
    ">
      Hello World with text-underline-offset
    </div>

    <div class="
      underline decoration-2 decoration-sky-500 hover:decoration-pink-500
      transition-[text-decoration-color]
    ">
      Hello World with text-decoration-color
    </div>

    <div class="
      opacity-50 hover:opacity-100 hover:text-pink-500 underline underline-offset-2 hover:underline-offset-8 decoration-2 decoration-sky-500 hover:decoration-pink-500
      transition-[color,_opacity,_text-underline-offset,_text-decoration-color]
    ">
      Hello World with link
    </div>

<!-- end snippet -->

Make sure to either avoid using spaces, or if you want to use them, replace spaces with the underscore (`_`) character.
